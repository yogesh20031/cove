import type { ComponentPropsWithoutRef } from 'react'
import { cn } from '@/lib/cn'

export type Tone = 'ivory' | 'sand' | 'navy' | 'navy-deep'

export const toneClass: Record<Tone, string> = {
  ivory: 'bg-ivory text-ink',
  sand: 'bg-sand text-ink',
  navy: 'bg-navy text-on-navy',
  'navy-deep': 'bg-navy-deep text-on-navy',
}

type SectionProps = ComponentPropsWithoutRef<'section'> & { tone: Tone }

// A colour owns a whole band, edge to edge (DESIGN.md, "The Region Rule").
export function Section({ tone, className, ...props }: SectionProps) {
  return (
    <section data-tone={tone} className={cn('relative py-section', toneClass[tone], className)} {...props} />
  )
}
