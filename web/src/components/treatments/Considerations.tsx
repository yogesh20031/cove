import type { Treatment } from '@/content/treatments'
import { riskStatement } from '@/content/wording'

export function Considerations({ treatment }: { treatment: Treatment }) {
  return (
    <div className="gap-8 grid">
      <div className="border-t border-rule pt-6">
        <h3 className="text-label font-semibold text-gold-text">Risks</h3>
        <p className="mt-2 max-w-144 text-ink-soft">{treatment.risks}</p>
      </div>
      <div className="border-t border-rule pt-6">
        <h3 className="text-label font-semibold text-gold-text">Alternatives</h3>
        <p className="mt-2 max-w-144 text-ink-soft">{treatment.alternatives}</p>
      </div>
      <p className="max-w-144 border-l border-gold pl-5 font-semibold">{riskStatement}</p>
    </div>
  )
}
