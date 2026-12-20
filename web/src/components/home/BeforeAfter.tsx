'use client'

import Image, { type StaticImageData } from 'next/image'
import { useEffect, useRef, type KeyboardEvent, type PointerEvent } from 'react'
import { GripIcon } from '@/components/icons/GripIcon'
import { cn } from '@/lib/cn'
import styles from './BeforeAfter.module.css'

type BeforeAfterProps = {
  before: StaticImageData
  after: StaticImageData
  alt: string
  /** Grade the "before" to fake a difference in the demo. */
  graded?: boolean
}

// One demonstration pass, so visitors see it can be dragged.
const SWEEP = [50, 18, 82, 50]
const SWEEP_MS = 2600
const ease = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2)
const label =
  'absolute top-5 bg-navy-deep/72 px-3 py-1.5 text-micro font-semibold tracking-[0.16em] text-on-navy uppercase pointer-events-none'

export function BeforeAfter({ before, after, alt, graded = false }: BeforeAfterProps) {
  const root = useRef<HTMLDivElement>(null)
  const handle = useRef<HTMLDivElement>(null)
  const position = useRef(50)
  const stopSweep = useRef(() => {})

  // Written to the DOM directly: a re-render per frame of a drag would be wasted work.
  function setPosition(percent: number) {
    const value = Math.min(100, Math.max(0, percent))
    position.current = value
    root.current?.style.setProperty('--pos', `${value}%`)
    handle.current?.setAttribute('aria-valuenow', String(Math.round(value)))
    handle.current?.setAttribute('aria-valuetext', `${Math.round(value)}% before`)
  }

  useEffect(() => {
    const element = root.current
    if (!element || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    let frame = 0
    let timer = 0
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return
        observer.disconnect()
        timer = window.setTimeout(() => {
          const start = performance.now()
          element.dataset.sweeping = 'true'
          const step = (now: number) => {
            const t = Math.min(1, (now - start) / SWEEP_MS)
            const along = t * (SWEEP.length - 1)
            const index = Math.min(SWEEP.length - 2, Math.floor(along))
            const from = SWEEP[index] ?? 50
            const to = SWEEP[index + 1] ?? 50
            const value = from + (to - from) * ease(along - index)
            position.current = value
            element.style.setProperty('--pos', `${value}%`)
            if (t < 1) frame = requestAnimationFrame(step)
            else delete element.dataset.sweeping
          }
          frame = requestAnimationFrame(step)
        }, 450)
      },
      { threshold: 0.6 },
    )
    observer.observe(element)
    stopSweep.current = () => {
      observer.disconnect()
      window.clearTimeout(timer)
      cancelAnimationFrame(frame)
      delete element.dataset.sweeping
    }
    return () => stopSweep.current()
  }, [])

  const fromPointer = (event: PointerEvent) => {
    const rect = event.currentTarget.getBoundingClientRect()
    setPosition(((event.clientX - rect.left) / rect.width) * 100)
  }

  function onPointerDown(event: PointerEvent<HTMLDivElement>) {
    stopSweep.current()
    event.currentTarget.setPointerCapture(event.pointerId)
    event.currentTarget.dataset.dragging = 'true'
    fromPointer(event)
  }

  function onPointerEnd(event: PointerEvent<HTMLDivElement>) {
    delete event.currentTarget.dataset.dragging
  }

  function onKeyDown(event: KeyboardEvent) {
    const step = event.shiftKey ? 10 : 2
    const now = Math.round(position.current)
    const next: Record<string, number> = {
      ArrowLeft: now - step,
      ArrowDown: now - step,
      ArrowRight: now + step,
      ArrowUp: now + step,
      Home: 0,
      End: 100,
    }
    const target = next[event.key]
    if (target === undefined) return
    event.preventDefault()
    stopSweep.current()
    setPosition(target)
  }

  return (
    <div
      ref={root}
      data-reveal
      className={styles.compare}
      onPointerDown={onPointerDown}
      onPointerMove={(event) => {
        if (event.currentTarget.dataset.dragging) fromPointer(event)
      }}
      onPointerUp={onPointerEnd}
      onPointerCancel={onPointerEnd}
    >
      <Image
        src={after}
        alt={`After treatment: ${alt}`}
        fill
        sizes="(min-width: 60rem) 60vw, 100vw"
        className={styles.image}
        draggable={false}
      />
      <div className={styles.before}>
        <Image
          src={before}
          alt="Before treatment"
          fill
          sizes="(min-width: 60rem) 60vw, 100vw"
          className={cn(styles.image, graded && styles.graded)}
          draggable={false}
        />
      </div>
      <span aria-hidden="true" className={cn(label, 'left-5')}>
        Before
      </span>
      <span aria-hidden="true" className={cn(label, 'right-5')}>
        After
      </span>
      <div
        ref={handle}
        role="slider"
        tabIndex={0}
        aria-label="Compare before and after"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={50}
        aria-valuetext="50% before"
        onKeyDown={onKeyDown}
        className={styles.handle}
      >
        <span className={styles.grip}>
          <GripIcon />
        </span>
      </div>
    </div>
  )
}
