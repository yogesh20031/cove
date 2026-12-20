'use client'

import { useEffect, useRef } from 'react'
import { cn } from '@/lib/cn'

// Reading progress, written straight to a CSS variable so scrolling never re-renders React.
export function HeaderProgress({ visible }: { visible: boolean }) {
  const ref = useRef<HTMLSpanElement>(null)

  useEffect(() => {
    const line = ref.current
    if (!line) return
    let frame = 0
    function update() {
      frame = 0
      const max = document.documentElement.scrollHeight - window.innerHeight
      line?.style.setProperty('--p', String(max > 0 ? window.scrollY / max : 0))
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

  return (
    <span
      ref={ref}
      aria-hidden="true"
      className={cn(
        'absolute inset-x-0 -bottom-px h-px origin-left scale-x-(--p,0) bg-gold transition-opacity duration-400 ease-out',
        visible ? 'opacity-100' : 'opacity-0',
      )}
    />
  )
}
