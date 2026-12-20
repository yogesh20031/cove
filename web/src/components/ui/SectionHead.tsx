import type { ReactNode } from 'react'
import { SplitHeading } from './SplitHeading'

type SectionHeadProps = {
  id: string
  title: string
  intro?: ReactNode
}

export function SectionHead({ id, title, intro }: SectionHeadProps) {
  return (
    <div className="mb-section-head gap-5 grid lg:grid-cols-2 lg:items-end">
      <SplitHeading as="h2" id={id} className="text-headline">
        {title}
      </SplitHeading>
      {intro && <p className="max-w-136 text-lead text-ink-soft">{intro}</p>}
    </div>
  )
}
