import type { PriceGroupData } from '@/content/fees'
import { PriceRow } from './PriceRow'

export function PriceGroup({ group }: { group: PriceGroupData }) {
  return (
    <div>
      <h3 id={group.id} className="border-b border-ink pb-3.5 text-label font-semibold text-ink-soft">
        {group.title}
      </h3>
      <ul aria-labelledby={group.id} data-reveal-group>
        {group.rows.map((row) => (
          <PriceRow key={row.id} row={row} />
        ))}
      </ul>
    </div>
  )
}
