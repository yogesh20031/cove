import { useEffect, useState, type RefObject } from 'react'

export function useInView(ref: RefObject<Element | null>, threshold: number) {
  const [inView, setInView] = useState(false)
  useEffect(() => {
    const element = ref.current
    if (!element) return
    const observer = new IntersectionObserver(([entry]) => setInView(entry?.isIntersecting ?? false), {
      threshold,
    })
    observer.observe(element)
    return () => observer.disconnect()
  }, [ref, threshold])
  return inView
}
