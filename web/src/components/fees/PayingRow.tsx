import { CardIcon } from '@/components/icons/CardIcon'
import { FundsIcon } from '@/components/icons/FundsIcon'
import { PlanIcon } from '@/components/icons/PlanIcon'
import { PAYING } from '@/content/fees'

const ICONS = { card: CardIcon, funds: FundsIcon, plan: PlanIcon }

export function PayingRow() {
  return (
    <ul
      aria-label="How paying works"
      data-reveal-group
      className="gap-8 grid border-t border-rule pt-10 lg:grid-cols-3 lg:gap-0"
    >
      {PAYING.map(({ icon, title, text }) => {
        const Icon = ICONS[icon]
        return (
          <li
            key={title}
            className="gap-x-4 grid grid-cols-[auto_1fr] content-start lg:px-8 lg:first:pl-0 lg:[&+li]:border-l lg:[&+li]:border-rule"
          >
            <Icon className="row-span-2 mt-0.5 size-6 text-gold-text" />
            <h3 className="font-semibold">{title}</h3>
            <p className="mt-1.5 text-meta text-ink-soft">{text}</p>
          </li>
        )
      })}
    </ul>
  )
}
