import type { ComponentPropsWithoutRef } from 'react'
import { cn } from '@/lib/cn'

export type Tone = 'ivory' | 'sage' | 'forest' | 'forest-deep'

export const toneClass: Record<Tone, string> = {
  ivory: 'bg-ivory text-ink',
  sage: 'bg-sage text-ink',
  forest: 'bg-forest text-on-forest',
  'forest-deep': 'bg-forest-deep text-on-forest',
}

type SectionProps = ComponentPropsWithoutRef<'section'> & { tone: Tone }

// A colour owns a whole band, edge to edge (DESIGN.md, "The Region Rule").
export function Section({ tone, className, ...props }: SectionProps) {
  return (
    <section data-tone={tone} className={cn('relative py-section', toneClass[tone], className)} {...props} />
  )
}
