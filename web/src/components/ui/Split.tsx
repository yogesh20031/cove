import type { ReactNode } from 'react'
import { SplitHeading } from './SplitHeading'

// A heading column beside its content, the inner pages' main rhythm.
export function Split({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  return (
    <div className="gap-10 grid lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-24">
      <SplitHeading as="h2" id={id} className="text-[clamp(2rem,3.6vw,3rem)] leading-[1.08]">
        {title}
      </SplitHeading>
      <div>{children}</div>
    </div>
  )
}
