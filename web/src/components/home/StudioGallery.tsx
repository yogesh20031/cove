'use client'

import { useRef, useState, type KeyboardEvent } from 'react'
import { STUDIO_PANELS } from '@/content/studio'
import { StudioPanel } from './StudioPanel'
import styles from './StudioGallery.module.css'

const STEPS: Record<string, number> = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }

export function StudioGallery() {
  const [open, setOpen] = useState(0)
  const buttons = useRef<(HTMLButtonElement | null)[]>([])

  function onKeyDown(event: KeyboardEvent, index: number) {
    const step = STEPS[event.key]
    if (!step) return
    event.preventDefault()
    const next = (index + step + STUDIO_PANELS.length) % STUDIO_PANELS.length
    setOpen(next)
    buttons.current[next]?.focus()
  }

  return (
    <ul data-reveal className={styles.panels}>
      {STUDIO_PANELS.map((panel, index) => (
        <StudioPanel
          key={panel.id}
          panel={panel}
          open={open === index}
          ref={(node) => {
            buttons.current[index] = node
          }}
          onOpen={() => setOpen(index)}
          onKeyDown={(event) => onKeyDown(event, index)}
        />
      ))}
    </ul>
  )
}
