import { PanelShell } from './PanelShell'

// Three rows and a footer link, at the exact heights of the real panel.
export function HeroPanelSkeleton() {
  return (
    <PanelShell title="Next open consultations">
      <div aria-hidden="true">
        <div className="h-14 border-t border-forest-line" />
        <div className="h-14 border-t border-forest-line" />
        <div className="h-14 border-t border-forest-line" />
        <div className="h-9.25 border-t border-forest-line" />
      </div>
      <p className="sr-only">Loading open times</p>
    </PanelShell>
  )
}
