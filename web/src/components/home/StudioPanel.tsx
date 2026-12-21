import Image from 'next/image'
import { loadEarly } from '@/lib/image-loading'
import type { KeyboardEvent, Ref } from 'react'
import type { StudioPanelData } from '@/content/studio'
import { cn } from '@/lib/cn'
import styles from './StudioGallery.module.css'

type StudioPanelProps = {
  panel: StudioPanelData
  open: boolean
  ref: Ref<HTMLButtonElement>
  onOpen: () => void
  onKeyDown: (event: KeyboardEvent) => void
}

export function StudioPanel({ panel, open, ref, onOpen, onKeyDown }: StudioPanelProps) {
  const captionId = `studio-${panel.id}`
  return (
    <li className={cn(styles.panel, open && styles.active)}>
      <button
        ref={ref}
        type="button"
        aria-expanded={open}
        aria-controls={captionId}
        onClick={onOpen}
        onKeyDown={onKeyDown}
        className={styles.button}
      >
        <span className={cn(styles.tab, 'serif text-[1.35rem]')}>{panel.name}</span>
      </button>
      <Image
        src={panel.photo.src}
        alt={panel.photo.alt}
        fill
        sizes="(min-width: 60rem) 60vw, 100vw"
        placeholder="blur"
        {...loadEarly}
      />
      <div id={captionId} className={styles.caption}>
        <h3 className="serif text-title">{panel.name}</h3>
        <p className="mt-1.5 max-w-104 text-meta text-on-forest-soft">{panel.caption}</p>
      </div>
    </li>
  )
}
