import { CheckIcon } from '@/components/icons/CheckIcon'
import { ButtonLink } from '@/components/ui/ButtonLink'
import { CONSULT_CARD } from '@/content/fees'
import { CONSULTATION } from '@/content/practice'
import { consultationCredit, consultationFee } from '@/content/wording'
import { cn } from '@/lib/cn'

// The one fixed price, set apart the way a pricing section highlights its featured plan.
export function ConsultCard({ className }: { className?: string }) {
  return (
    <article
      aria-labelledby="consult-title"
      data-reveal
      data-tone="forest"
      className={cn(
        'p-[clamp(1.75rem,3vw,2.5rem)] bg-forest text-on-forest lg:sticky lg:top-[calc(var(--spacing-header)+2rem)]',
        className,
      )}
    >
      <p className="text-label font-semibold text-on-forest-label">{CONSULT_CARD.label}</p>
      <h3 id="consult-title" className="serif mt-2.5 text-title">
        {CONSULT_CARD.title}
      </h3>
      <p className="gap-x-4 gap-y-2 mt-6 flex flex-wrap items-baseline border-t border-forest-line pt-6">
        <span className="serif text-[clamp(3rem,5vw,4rem)] leading-none lining-nums">
          {consultationFee()}
        </span>
        <span className="text-small text-on-forest-soft">
          {CONSULTATION.minutes} {CONSULT_CARD.unit}
        </span>
      </p>
      <p className="mt-3.5 text-small text-on-forest-soft">{consultationCredit()}</p>
      <ul className="gap-3 mt-7 mb-8 grid border-t border-forest-line pt-6">
        {CONSULT_CARD.includes.map((item) => (
          <li key={item} className="gap-3 flex items-start text-meta">
            <CheckIcon className="mt-1 text-link" />
            {item}
          </li>
        ))}
      </ul>
      <ButtonLink href="/book" block>
        Book an appointment
      </ButtonLink>
    </article>
  )
}
