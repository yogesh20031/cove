import type { ReactNode } from 'react'
import { consultationFee, consultationNoteTail } from '@/content/wording'

// The box both hero panels (and the loading state) share, so nothing moves when the times arrive.
export function PanelShell({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="p-7 max-w-104 border border-forest-line bg-forest/92">
      <h2 id="hero-panel-title" className="serif text-[1.6rem] leading-tight">
        {title}
      </h2>
      <p className="mt-1.5 mb-5 text-label text-on-forest-soft">
        <strong className="font-semibold text-on-forest">{consultationFee()}</strong> {consultationNoteTail()}
      </p>
      {children}
    </div>
  )
}
