import { useEffect, type RefObject } from 'react'

// Where the bottom edge cuts the wordmark, in em below the baseline. Negative cuts into the letters.
const CUT = -0.06

const clampTo = (value: number, low: number, high: number) => Math.min(high, Math.max(low, value))
// Two slow, unrelated waves, so the drift never visibly repeats.
const drift = (t: number) => 58 + 9 * (0.7 * Math.sin(t * 0.21) + 0.3 * Math.sin(t * 0.077 + 1.3))
// Frame-rate independent easing: k is the share of the gap closed per 1/60 s.
const approach = (from: number, to: number, k: number, dt: number) =>
  to + (from - to) * Math.pow(1 - k, clampTo(dt, 0, 0.1) * 60)

// The baseline of the wordmark's real font, as a fraction of its size, read off a canvas.
function baselineOf(font: string) {
  const context = document.createElement('canvas').getContext('2d')
  if (!context) return 0.8
  context.font = font
  const { fontBoundingBoxAscent: ascent, fontBoundingBoxDescent: descent } = context.measureText('Bharosa')
  if (!(ascent > 0) || !(descent >= 0)) return 0.8
  return clampTo(((100 - ascent - descent) / 2 + ascent) / 100, 0.5, 1.2)
}

type FooterRefs = {
  footer: RefObject<HTMLElement | null>
  word: RefObject<HTMLDivElement | null>
}

export function useFooterLight({ footer: footerRef, word: wordRef }: FooterRefs) {
  useEffect(() => {
    const footer = footerRef.current
    const word = wordRef.current
    if (!footer || !word) return
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const letters = [...word.querySelectorAll<HTMLElement>('[data-letter]')]

    // Reveal order: each label, then the items under it, 70ms apart; the letters follow on their own clock.
    footer.querySelectorAll<HTMLElement>('[data-rise], [data-label]').forEach((element, i) => {
      element.style.setProperty('--d', `${70 * (i + 1)}ms`)
    })
    letters.forEach((letter, i) => letter.parentElement?.style.setProperty('--d', `${260 + i * 75}ms`))

    // Fit the wordmark to the column, crop it, then tell each letter where it sits inside the footer.
    function fitWord() {
      if (!footer || !word) return
      const target = word.parentElement?.clientWidth ?? 0
      word.style.setProperty('--word-size', '100px')
      const measured = word.offsetWidth
      if (!(measured > 0) || !(target > 0)) return
      // A four-letter word would grow into a tower at full width, so cap it.
      const size = Math.min((100 * target) / measured, target * 0.42)
      word.style.setProperty('--word-size', `${size}px`)
      const style = getComputedStyle(word)
      const baseline = baselineOf(`${style.fontWeight} 100px ${style.fontFamily}`)
      footer.style.setProperty('--word-height', `${Math.max(0, size * (baseline + CUT))}px`)

      const rect = footer.getBoundingClientRect()
      footer.style.setProperty('--rw', `${rect.width}px`)
      footer.style.setProperty('--rh', `${rect.height}px`)
      let top = 0
      letters.forEach((letter, i) => {
        // offsetLeft/Top ignore the reveal translate, so the light lines up while letters are still rising.
        let x = 0
        let y = 0
        for (let node: Element | null = letter; node instanceof HTMLElement && node !== footer;) {
          x += node.offsetLeft
          y += node.offsetTop
          node = node.offsetParent
        }
        letter.style.setProperty('--x', `${x}px`)
        letter.style.setProperty('--y', `${y}px`)
        if (i === 0) top = y
      })
      footer.style.setProperty('--top', `${top}px`)
      footer.style.setProperty('--bot', `${top + size * 0.92}px`)
    }

    let fitFrame = 0
    const scheduleFit = () => {
      cancelAnimationFrame(fitFrame)
      fitFrame = requestAnimationFrame(fitWord)
    }
    fitWord()
    const resize = new ResizeObserver(scheduleFit)
    resize.observe(footer)
    void document.fonts.ready.then(scheduleFit)
    footer.dataset.ready = 'true'

    const onClick = (event: Event) => {
      const letter = event.target
      if (reduce || !(letter instanceof HTMLElement) || !letter.hasAttribute('data-letter')) return
      delete letter.dataset.hop
      void letter.offsetWidth // restarts the animation
      letter.dataset.hop = 'true'
    }
    const onAnimationEnd = (event: Event) => {
      if (event.target instanceof HTMLElement) delete event.target.dataset.hop
    }
    word.addEventListener('click', onClick)
    word.addEventListener('animationend', onAnimationEnd)

    // Pointer state stays out of the DOM until a frame writes it as CSS variables.
    const pointer = { u: 0.5, x: 0, y: 0, inside: false }
    function setLight(b: number, px: number, py: number, g: number) {
      footer?.style.setProperty('--b', `${b.toFixed(2)}%`)
      footer?.style.setProperty('--px', `${px.toFixed(1)}px`)
      footer?.style.setProperty('--py', `${py.toFixed(1)}px`)
      footer?.style.setProperty('--g', g.toFixed(3))
    }
    function trackPointer(event: PointerEvent) {
      if (!footer) return
      const rect = footer.getBoundingClientRect()
      pointer.x = event.clientX - rect.left
      pointer.y = event.clientY - rect.top
      pointer.u = rect.width ? pointer.x / rect.width : 0.5
      pointer.inside = event.type !== 'pointerleave'
      if (reduce) setLight(58, pointer.x, pointer.y, pointer.inside ? 1 : 0)
    }
    footer.addEventListener('pointerenter', trackPointer)
    footer.addEventListener('pointermove', trackPointer)
    footer.addEventListener('pointerleave', trackPointer)

    let frame = 0
    const light = { b: 58, px: 0, py: 0, g: 0, t: performance.now() / 1000, last: performance.now() }
    function tick(now: number) {
      const dt = Math.min(0.1, (now - light.last) / 1000)
      light.last = now
      light.t += dt
      const idle = drift(light.t)
      // With the pointer inside, the beam leans toward it but keeps a little of its drift.
      const target = pointer.inside ? (30 + 52 * clampTo(pointer.u, 0, 1)) * 0.75 + idle * 0.25 : idle
      light.b = approach(light.b, target, 0.035, dt)
      light.px = approach(light.px, pointer.x, 0.16, dt)
      light.py = approach(light.py, pointer.y, 0.16, dt)
      light.g = approach(light.g, pointer.inside ? 1 : 0, 0.06, dt)
      setLight(light.b, light.px, light.py, light.g)
      frame = requestAnimationFrame(tick)
    }

    // Reveal once on first sight; the light only runs while the footer is on screen.
    const observer = new IntersectionObserver(
      ([entry]) => {
        const visible = entry?.isIntersecting ?? false
        if (visible) footer.dataset.in = 'true'
        if (reduce) return
        if (visible && !frame) {
          light.last = performance.now()
          frame = requestAnimationFrame(tick)
        } else if (!visible && frame) {
          cancelAnimationFrame(frame)
          frame = 0
        }
      },
      { threshold: 0.12 },
    )
    observer.observe(footer)

    return () => {
      observer.disconnect()
      resize.disconnect()
      cancelAnimationFrame(frame)
      cancelAnimationFrame(fitFrame)
      word.removeEventListener('click', onClick)
      word.removeEventListener('animationend', onAnimationEnd)
      footer.removeEventListener('pointerenter', trackPointer)
      footer.removeEventListener('pointermove', trackPointer)
      footer.removeEventListener('pointerleave', trackPointer)
    }
  }, [footerRef, wordRef])
}
