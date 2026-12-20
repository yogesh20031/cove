'use client'

import { useEffect } from 'react'

// Writes offsets as CSS variables; the elements decide what to do with them.
export function ParallaxController() {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    let frame = 0

    function update() {
      frame = 0
      const viewport = window.innerHeight
      document.querySelectorAll<HTMLElement>('[data-parallax]').forEach((element) => {
        const rect = element.parentElement?.getBoundingClientRect()
        if (!rect || rect.bottom < -200 || rect.top > viewport + 200) return
        const fromCentre = rect.top + rect.height / 2 - viewport / 2
        element.style.setProperty(
          '--parallax',
          `${(fromCentre * Number(element.dataset.parallax)).toFixed(1)}px`,
        )
      })
      const hero = document.querySelector<HTMLElement>('[data-hero]')
      hero?.style.setProperty('--hero-scroll', Math.min(1, window.scrollY / viewport).toFixed(3))
    }
    const schedule = () => {
      frame ||= requestAnimationFrame(update)
    }

    window.addEventListener('scroll', schedule, { passive: true })
    update()
    return () => {
      window.removeEventListener('scroll', schedule)
      cancelAnimationFrame(frame)
    }
  }, [])

  return null
}
