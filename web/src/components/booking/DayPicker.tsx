import type { DayId } from '@/lib/booking/types'
import { dayParts, formatDayLong } from '@/lib/booking/time'
import { cn } from '@/lib/cn'
import styles from './booking.module.css'

export type DayChoice = {
  dayId: DayId
  /** Open times that day; undefined in request mode, where no times are shown. */
  free?: number
}

type DayPickerProps = {
  days: readonly DayChoice[]
  selected: DayId | null
  direction: -1 | 1
  errorId?: string
  onChoose: (dayId: DayId) => void
}

export function DayPicker({ days, selected, direction, errorId, onChoose }: DayPickerProps) {
  return (
    <fieldset>
      <legend className="sr-only">Day</legend>
      {/* Keyed by the first day, so a new week animates in. */}
      <div
        key={days[0]?.dayId}
        className={cn('gap-1 grid grid-cols-7 sm:gap-1.5', direction === 1 ? styles.forward : styles.back)}
      >
        {days.map(({ dayId, free }) => {
          const { weekdayShort, day } = dayParts(dayId)
          const full = free === 0
          const status = free === undefined ? '' : full ? ', fully booked' : `, ${free} times free`
          return (
            <label key={dayId} className="relative">
              <input
                type="radio"
                name="day-option"
                data-field="slot"
                checked={dayId === selected}
                disabled={full}
                onChange={() => onChoose(dayId)}
                aria-label={`${formatDayLong(dayId)}${status}`}
                aria-describedby={errorId}
                className="peer inset-0 m-0 absolute cursor-pointer opacity-0 disabled:cursor-not-allowed"
              />
              <span
                aria-hidden="true"
                className="gap-0.5 py-3 grid justify-items-center border border-rule bg-paper text-center transition-colors duration-250 peer-checked:border-forest peer-checked:bg-forest peer-checked:text-on-forest peer-hover:border-ink/45 peer-focus-visible:outline-2 peer-focus-visible:outline-offset-3 peer-focus-visible:outline-gold-text peer-disabled:bg-transparent peer-disabled:text-ink/45 peer-checked:[&>.day-weekday]:text-on-forest-soft peer-checked:[&>.day-free]:text-gold peer-disabled:[&>*]:text-ink/45"
              >
                <span className="day-weekday text-micro font-semibold tracking-[0.08em] text-ink-soft uppercase">
                  {weekdayShort}
                </span>
                <span className="serif text-[clamp(1.5rem,3vw,2rem)] leading-none lining-nums">{day}</span>
                {free !== undefined && (
                  <span className="day-free text-micro whitespace-nowrap text-gold-text">
                    {full ? 'Full' : `${free} free`}
                  </span>
                )}
              </span>
            </label>
          )
        })}
      </div>
    </fieldset>
  )
}
