import { useEffect, useState } from 'react'

// True once the element with id="hero" has scrolled up behind the header.
export function useHeroPassed(enabled: boolean) {
  const [passed, setPassed] = useState(false)

  useEffect(() => {
    const hero = enabled ? document.getElementById('hero') : null
    if (!hero) return
    const observer = new IntersectionObserver(([entry]) => setPassed(!entry?.isIntersecting), {
      rootMargin: '-80px 0px 0px 0px',
    })
    observer.observe(hero)
    return () => observer.disconnect()
  }, [enabled])

  return passed
}
