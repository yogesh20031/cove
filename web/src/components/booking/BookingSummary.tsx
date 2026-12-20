import Image from 'next/image'
import { ArrowIcon } from '@/components/icons/ArrowIcon'
import { CheckIcon } from '@/components/icons/CheckIcon'
import { PinIcon } from '@/components/icons/PinIcon'
import { buttonClass } from '@/components/ui/button-class'
import { ExternalLink } from '@/components/ui/ExternalLink'
import { textLinkClass } from '@/components/ui/TextLink'
import { BOOKING_COPY } from '@/content/booking'
import { DENTIST } from '@/content/dentist'
import { PHOTOS } from '@/content/images'
import { PRACTICE } from '@/content/practice'
import type { Visit } from '@/lib/booking/types'
import { cn } from '@/lib/cn'
import styles from './booking.module.css'

type BookingSummaryProps = {
  /** What's shown before a choice is made: most people arrive to book a consultation. */
  visit: Visit
  chosen: boolean
  dayLabel: string
  timeTitle: string
  timeLabel: string
  submitLabel: string
  pending: boolean
  alert?: string
}

export function BookingSummary({
  visit,
  chosen,
  dayLabel,
  timeTitle,
  timeLabel,
  submitLabel,
  pending,
  alert,
}: BookingSummaryProps) {
  const rows = [
    { term: 'Treatment', value: chosen ? visit.name : '' },
    { term: 'Day', value: dayLabel },
    { term: timeTitle, value: timeLabel },
  ]
  return (
    <aside
      aria-labelledby="summary-title"
      className="gap-4 grid lg:sticky lg:top-[calc(var(--spacing-header)+1.5rem)]"
    >
      <div
        data-tone="navy"
        className="p-7 bg-navy text-on-navy shadow-[0_30px_60px_-30px_rgb(15_30_51/0.55)]"
      >
        <div className="gap-4 pb-5 flex items-center border-b border-navy-line">
          <Image
            src={PHOTOS.dentist.src}
            alt=""
            sizes="3.5rem"
            className="size-14 object-cover object-[50%_15%]"
          />
          <p className="grid leading-[1.3]">
            <strong id="summary-title" className="serif text-[1.5rem] font-medium">
              {visit.group === 'care' ? 'Your check-up' : 'Your consultation'}
            </strong>
            <span className="text-label text-on-navy-soft">with {DENTIST.name}</span>
          </p>
        </div>
        <dl className="mt-2 mb-6 text-small">
          {rows.map(({ term, value }) => (
            <Row key={term} term={term}>
              {/* Keyed by the value, so a change animates. */}
              <dd key={value} className={cn('text-right', value ? styles.changed : 'text-on-navy/55')}>
                {value || 'Not chosen'}
              </dd>
            </Row>
          ))}
          <Row term="Length">
            <dd className="text-right">{visit.minutes} minutes</dd>
          </Row>
          <Row term="Fee">
            <dd className="text-right">
              {visit.feeLabel}
              <span className="block text-caption text-on-navy-soft">{visit.feeNote}</span>
            </dd>
          </Row>
        </dl>
        <div role="alert">{alert && <p className="mb-4 text-small text-error-blush">{alert}</p>}</div>
        <button type="submit" form="booking" disabled={pending} className={buttonClass({ block: true })}>
          {pending ? 'Sending…' : submitLabel}
        </button>
        <ul className="mt-5 gap-2.5 grid text-label text-on-navy-soft">
          {BOOKING_COPY.notes.map((note) => (
            <li key={note} className="gap-2.5 flex items-start">
              <CheckIcon className="mt-1 text-gold" />
              {note}
            </li>
          ))}
        </ul>
      </div>
      <div className="gap-3 py-5 px-7 flex border border-rule text-small text-ink-soft">
        <PinIcon className="mt-1 text-gold-text" />
        <p>
          {PRACTICE.address.line1}, {PRACTICE.address.suburb}
          <br />
          <ExternalLink href={PRACTICE.mapsUrl} className={textLinkClass}>
            Get directions
            <ArrowIcon />
          </ExternalLink>
        </p>
      </div>
    </aside>
  )
}

function Row({ term, children }: { term: string; children: React.ReactNode }) {
  return (
    <div className="gap-4 py-3 grid grid-cols-[6rem_1fr] border-b border-navy-line">
      <dt className="text-on-navy-soft">{term}</dt>
      {children}
    </div>
  )
}
