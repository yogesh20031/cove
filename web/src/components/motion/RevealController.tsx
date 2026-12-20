'use client'

import { usePathname } from 'next/navigation'
import { useEffect } from 'react'

const TARGETS = '[data-reveal], [data-reveal-group] > *, [data-split]'

// Stagger order: a group child's position, or each word's position inside a split heading.
function index(element: HTMLElement) {
  if (element.parentElement?.hasAttribute('data-reveal-group')) {
    const position = Array.prototype.indexOf.call(element.parentElement.children, element)
    element.style.setProperty('--i', String(position))
  }
  if (element.hasAttribute('data-split')) {
    element
      .querySelectorAll<HTMLElement>('.split-word > span')
      .forEach((word, i) => word.style.setProperty('--i', String(i)))
  }
}

// Revealed elements are marked with an attribute, not a class: React rewrites className on re-render
// and would hide them again.
export function RevealController() {
  const pathname = usePathname()

  useEffect(() => {
    const root = document.documentElement
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const seen = new WeakSet<Element>()
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return
          entry.target.setAttribute('data-revealed', '')
          observer.unobserve(entry.target)
        })
      },
      { threshold: 0.15, rootMargin: '0px 0px -8% 0px' },
    )

    function scan() {
      // Anything already on screen on first paint stays put rather than blinking out and back.
      const firstPass = !root.classList.contains('reveal-ready')
      document.querySelectorAll<HTMLElement>(TARGETS).forEach((element) => {
        if (seen.has(element) || element.hasAttribute('data-revealed')) return
        seen.add(element)
        index(element)
        const rect = element.getBoundingClientRect()
        const onScreen = rect.top < window.innerHeight && rect.bottom > 0
        if (reduce || (firstPass && onScreen)) element.setAttribute('data-revealed', '')
        else observer.observe(element)
      })
      root.classList.add('reveal-ready')
    }

    scan()
    // Streamed (Suspense) and client-rendered content arrives after this effect runs.
    let frame = 0
    const mutations = new MutationObserver(() => {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(scan)
    })
    mutations.observe(document.body, { childList: true, subtree: true })

    return () => {
      cancelAnimationFrame(frame)
      mutations.disconnect()
      observer.disconnect()
    }
  }, [pathname])

  return null
}
