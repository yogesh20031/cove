import type { ReactNode } from 'react'

export function VisitBlock({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="gap-4 grid content-start xl:px-8 xl:first:pl-0 xl:last:pr-0 xl:[&+div]:border-l xl:[&+div]:border-rule">
      <h3 className="text-label font-semibold text-on-forest-label">{title}</h3>
      {children}
    </div>
  )
}
