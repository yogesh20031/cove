import { FUNDS } from '@/content/funds'
import { PRACTICE } from '@/content/practice'

export function FundsList() {
  return (
    <div className="gap-5 grid border-t border-rule pt-10 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,2.2fr)] lg:items-baseline lg:gap-x-20">
      <h2 id="funds-title" className="text-label font-semibold text-ink-soft">
        {FUNDS.title}
      </h2>
      {/* A dot before every name, not between them, so wrapped lines never start with a stray separator. */}
      <ul
        aria-labelledby="funds-title"
        data-reveal-group
        className="serif gap-x-[clamp(1.75rem,4vw,3rem)] gap-y-3 flex flex-wrap text-[clamp(1.45rem,2.4vw,1.95rem)] leading-tight"
      >
        {FUNDS.names.map((name) => (
          <li
            key={name}
            className="gap-3 flex items-center before:size-1.25 before:rounded-full before:bg-gold"
          >
            {name}
          </li>
        ))}
      </ul>
      <p className="text-meta text-ink-soft lg:col-start-2">
        Fund not listed? Call{' '}
        <a href={PRACTICE.phone.href} className="font-semibold text-ink underline underline-offset-3">
          {PRACTICE.phone.display}
        </a>{' '}
        and we’ll check before you book.
      </p>
    </div>
  )
}
