import Link from 'next/link'
import { ArrowIcon } from '@/components/icons/ArrowIcon'
import { PhoneIcon } from '@/components/icons/PhoneIcon'
import { PRACTICE } from '@/content/practice'
import { getFirstOpenSlots } from '@/lib/booking/availability'
import { formatDayShort, formatTime } from '@/lib/booking/time'
import { PanelShell } from './PanelShell'

// Rendered at request time only (see HeroPanel), so reading the clock is safe.
export async function SlotsPanel() {
  const slots = await getFirstOpenSlots(new Date(), 3)

  return (
    <PanelShell title="Next open consultations">
      {slots.length === 0 ? (
        <a
          href={PRACTICE.phone.href}
          className="gap-2 flex min-h-14 items-center border-t border-forest-line font-semibold"
        >
          <PhoneIcon className="text-gold" />
          Call to find a time: {PRACTICE.phone.display}
        </a>
      ) : (
        <ul className="intro-rows grid">
          {slots.map(({ dayId, time }) => (
            <li key={`${dayId}-${time}`}>
              <Link
                href={`/book?day=${dayId}&time=${time}`}
                className="gap-4 grid h-14 grid-cols-[1fr_auto_auto] items-center border-t border-forest-line transition-colors hover:text-gold"
              >
                <span className="text-meta">
                  <span className="sr-only">Book </span>
                  {formatDayShort(dayId)}
                </span>
                <span className="font-semibold tabular-nums">{formatTime(time)}</span>
                <ArrowIcon className="text-gold" />
              </Link>
            </li>
          ))}
        </ul>
      )}
      <Link
        href="/book?step=time"
        className="gap-1.5 flex items-center border-t border-forest-line pt-4 text-label font-semibold"
      >
        See all times
        <ArrowIcon className="text-gold" />
      </Link>
    </PanelShell>
  )
}
