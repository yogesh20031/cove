import { useEffect, useRef } from 'react'
import { TextLink } from '@/components/ui/TextLink'
import { BOOKING_COPY } from '@/content/booking'
import { DENTIST } from '@/content/dentist'
import { PRACTICE } from '@/content/practice'
import type { Confirmation as ConfirmationData } from '@/lib/booking/types'
import styles from './booking.module.css'
import { CalendarDownload } from './CalendarDownload'

type ConfirmationProps = {
  confirmation: ConfirmationData
  /** As the patient typed it, so a typo is easy to spot. */
  phone: string
}

export function Confirmation({ confirmation, phone }: ConfirmationProps) {
  const heading = useRef<HTMLHeadingElement>(null)
  const { reference, visitName, visitGroup, minutes, dayLabel, firstName, when } = confirmation

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' })
    heading.current?.focus({ preventScroll: true })
  }, [])

  const slot = when.kind === 'slot'
  const asked = slot ? `${dayLabel} at ${when.timeLabel}` : `${dayLabel}, ${when.phrase}`
  const rows = [
    { term: visitGroup === 'care' ? 'Visit' : 'Consultation', value: visitName },
    {
      term: 'When',
      value: slot ? `${dayLabel}, ${when.timeLabel} (${minutes} minutes)` : `${dayLabel}, ${when.phrase}`,
    },
    { term: 'With', value: DENTIST.name },
    { term: 'Where', value: `${PRACTICE.address.line1}, ${PRACTICE.address.suburb}` },
    { term: 'Reference', value: reference },
  ]

  return (
    <section
      data-confirmation
      aria-labelledby="confirm-title"
      className={`mx-auto max-w-184 ${styles.confirm}`}
    >
      <svg viewBox="0 0 64 64" aria-hidden="true" className={`size-16 text-gold-text ${styles.mark}`}>
        <circle cx="32" cy="32" r="30" fill="none" stroke="currentColor" strokeWidth="1.5" />
        <path
          d="m20 33 8 8 16-17"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
      <h2
        ref={heading}
        tabIndex={-1}
        id="confirm-title"
        className="serif mt-8 text-[clamp(3rem,7vw,5rem)] leading-none outline-none"
      >
        Thank you, {firstName}.
      </h2>
      <p className="mt-5 max-w-144 text-large text-ink-soft">
        We’ve got your request for {asked}. We’ll text {phone} within the hour{' '}
        {slot ? 'to confirm it, during opening hours.' : 'with a time.'}
      </p>
      <dl className="my-10 border-t border-rule">
        {rows.map(({ term, value }) => (
          <div key={term} className="gap-x-6 gap-y-1 py-4 grid border-b border-rule sm:grid-cols-[9rem_1fr]">
            <dt className="text-label font-semibold text-gold-text">{term}</dt>
            <dd>{value}</dd>
          </div>
        ))}
      </dl>
      <div className="gap-x-8 gap-y-5 flex flex-wrap items-center">
        {slot && (
          <CalendarDownload confirmation={confirmation} startUtc={when.startUtc} endUtc={when.endUtc} />
        )}
        <TextLink href="/">Back to home</TextLink>
      </div>
      <ol className="mt-16 gap-6 pt-10 grid border-t border-rule md:grid-cols-3">
        {BOOKING_COPY.next.map((step) => (
          <li key={step.when} className="gap-1.5 grid content-start text-small text-ink-soft">
            <strong className="serif text-[1.4rem] font-medium text-ink">{step.when}</strong>
            {step.what}
          </li>
        ))}
      </ol>
    </section>
  )
}
