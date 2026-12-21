'use client'

import { useRef, type ReactNode } from 'react'
import { PRACTICE } from '@/content/practice'
import { useFooterLight } from '@/hooks/useFooterLight'
import { cn } from '@/lib/cn'
import styles from './FooterLight.module.css'

const LETTERS = [...PRACTICE.shortName]

// Owns the <footer> element and its light. The columns arrive as server-rendered children.
export function FooterLight({ children }: { children: ReactNode }) {
  const footer = useRef<HTMLElement>(null)
  const word = useRef<HTMLDivElement>(null)
  useFooterLight({ footer, word })

  return (
    <footer
      ref={footer}
      data-tone="forest-deep"
      className={cn(
        styles.footer,
        'bg-forest-deep text-on-forest max-md:pb-[calc(3.5rem+env(safe-area-inset-bottom))]',
      )}
    >
      <div className={styles.rule} aria-hidden="true" />
      <div className={styles.sky} aria-hidden="true">
        <div className={styles.wash} />
        <div className={styles.beam} />
        <div className={styles.glow} />
        <div className={styles.grain} />
      </div>
      {children}
      <div className={styles.word} aria-hidden="true">
        <div className={cn('wrap', styles.wordRow)}>
          <div ref={word} className={styles.wordIn}>
            {LETTERS.map((letter, position) => (
              // A name can repeat a letter, so the position is part of the key.
              <span key={`${position}${letter}`} className={styles.lift}>
                <span className={styles.letter} data-letter>
                  {letter}
                </span>
              </span>
            ))}
          </div>
        </div>
        <div className={styles.foot} />
      </div>
    </footer>
  )
}
