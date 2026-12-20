import { EVERYDAY_PRICES, FEES_NOTE, TREATMENT_PRICES } from '@/content/fees'
import { ConsultCard } from './ConsultCard'
import { PriceGroup } from './PriceGroup'

export function FeesGrid() {
  return (
    <div className="gap-14 grid lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:items-start lg:gap-[clamp(4rem,7vw,7rem)]">
      <ConsultCard />
      <div className="gap-12 grid">
        <PriceGroup group={EVERYDAY_PRICES} />
        <PriceGroup group={TREATMENT_PRICES} />
        <p className="max-w-144 text-label text-ink-soft">{FEES_NOTE}</p>
      </div>
    </div>
  )
}
