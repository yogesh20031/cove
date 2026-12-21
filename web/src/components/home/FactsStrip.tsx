import { CardIcon } from '@/components/icons/CardIcon'
import { ClockIcon } from '@/components/icons/ClockIcon'
import { PhoneIcon } from '@/components/icons/PhoneIcon'
import { PinIcon } from '@/components/icons/PinIcon'
import { FACTS } from '@/content/experience'

const ICONS = { phone: PhoneIcon, clock: ClockIcon, card: CardIcon, pin: PinIcon }

export function FactsStrip() {
  return (
    <section
      aria-label="Quick facts"
      data-tone="forest-deep"
      className="border-t border-forest-line bg-forest-deep text-on-forest"
    >
      <ul data-reveal-group className="wrap grid grid-cols-2 lg:grid-cols-4">
        {FACTS.map(({ icon, title, text }) => {
          const Icon = ICONS[icon]
          return (
            <li
              key={title}
              className="gap-3.5 flex items-start py-5.5 pr-3 max-lg:[&:nth-child(n+3)]:border-t max-lg:[&:nth-child(n+3)]:border-forest-line lg:px-6 lg:py-7 lg:first:pl-0 lg:[&+li]:border-l lg:[&+li]:border-forest-line"
            >
              <Icon className="mt-1 text-gold" />
              <span className="grid text-label leading-snug text-on-forest-soft">
                <strong className="text-meta font-semibold text-on-forest">{title}</strong>
                {text}
              </span>
            </li>
          )
        })}
      </ul>
    </section>
  )
}
