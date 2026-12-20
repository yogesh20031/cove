import type { PriceRow as PriceRowData } from '@/content/fees'

export function PriceRow({ row }: { row: PriceRowData }) {
  return (
    <li className="gap-x-6 gap-y-1 grid grid-cols-[minmax(0,1fr)_auto] items-baseline border-b border-rule py-4.5">
      <span className="serif text-price">{row.name}</span>
      <span className="col-start-2 row-span-2 row-start-1 self-center text-right font-semibold whitespace-nowrap tabular-nums">
        {row.price}
        {row.unit && <span className="block text-caption font-medium text-ink-soft">{row.unit}</span>}
      </span>
      <span className="text-small text-ink-soft">{row.note}</span>
    </li>
  )
}
