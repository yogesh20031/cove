import { ArrowIcon } from '@/components/icons/ArrowIcon'
import { ChevronIcon } from '@/components/icons/ChevronIcon'
import { buttonClass } from '@/components/ui/button-class'
import { PRACTICE } from '@/content/practice'
import { DAYS_PER_PAGE, type BookingState } from '@/lib/booking/reducer'
import { dayParts } from '@/lib/booking/time'
import type { BookingOptions, ClockTime, DayId, TimeWindow } from '@/lib/booking/types'
import { DayPicker, type DayChoice } from './DayPicker'
import { FieldError } from './FieldError'
import { SlotPicker } from './SlotPicker'
import { WindowPicker } from './WindowPicker'

type TimeStepProps = {
  options: BookingOptions
  state: BookingState
  onPage: (delta: -1 | 1) => void
  onDay: (dayId: DayId) => void
  onTime: (time: ClockTime) => void
  onWindow: (window: TimeWindow) => void
  onContinue: () => void
}

const arrowButton =
  'size-11 grid cursor-pointer place-items-center border border-rule bg-paper text-ink transition-colors duration-200 hover:border-forest disabled:cursor-not-allowed disabled:opacity-35 disabled:hover:border-rule'

export function TimeStep({ options, state, onPage, onDay, onTime, onWindow, onContinue }: TimeStepProps) {
  const all: DayChoice[] =
    options.mode === 'live'
      ? options.days.map(({ dayId, slots }) => ({
          dayId,
          free: slots.filter((slot) => slot.available).length,
        }))
      : options.days.map(({ dayId }) => ({ dayId }))
  const pageCount = Math.max(1, Math.ceil(all.length / DAYS_PER_PAGE))
  const page = Math.min(state.weekPage, pageCount - 1)
  const days = all.slice(page * DAYS_PER_PAGE, (page + 1) * DAYS_PER_PAGE)
  const months = [
    ...new Set(days.map(({ dayId }) => `${dayParts(dayId).month} ${dayParts(dayId).year}`)),
  ].join(' – ')
  const error = state.errors.slot
  const errorId = error ? 'slot-error' : undefined

  return (
    <>
      <div className="mb-4 gap-4 flex items-center justify-between">
        <p aria-live="polite" className="serif text-[1.5rem]">
          {months}
        </p>
        <div className="gap-2 flex">
          <button
            type="button"
            aria-label="Earlier dates"
            disabled={page === 0}
            onClick={() => onPage(-1)}
            className={arrowButton}
          >
            <ChevronIcon />
          </button>
          <button
            type="button"
            aria-label="Later dates"
            disabled={page >= pageCount - 1}
            onClick={() => onPage(1)}
            className={arrowButton}
          >
            <ChevronIcon className="-scale-x-100" />
          </button>
        </div>
      </div>

      {all.length === 0 ? (
        <p className="text-ink-soft">No times are open online just now. Call {PRACTICE.phone.display}.</p>
      ) : (
        <DayPicker
          days={days}
          selected={state.dayId}
          direction={state.weekDirection}
          errorId={errorId}
          onChoose={onDay}
        />
      )}

      <div key={state.dayId} aria-live="polite" className="mt-8 gap-6 grid min-h-24 content-start">
        <Times options={options} state={state} errorId={errorId} onTime={onTime} onWindow={onWindow} />
      </div>

      <FieldError id="slot-error" message={error} />
      <button
        type="button"
        onClick={onContinue}
        className={buttonClass({ variant: 'forest', className: 'mt-8' })}
      >
        Continue
        <ArrowIcon />
      </button>
    </>
  )
}

type TimesProps = Pick<TimeStepProps, 'options' | 'state' | 'onTime' | 'onWindow'> & { errorId?: string }

function Times({ options, state, errorId, onTime, onWindow }: TimesProps) {
  const prompt = <p className="text-meta text-ink-soft">Pick a day to see the times.</p>
  if (options.mode === 'live') {
    const day = options.days.find(({ dayId }) => dayId === state.dayId)
    return day ? (
      <SlotPicker slots={day.slots} selected={state.time} errorId={errorId} onChoose={onTime} />
    ) : (
      prompt
    )
  }
  const day = options.days.find(({ dayId }) => dayId === state.dayId)
  return day ? (
    <WindowPicker
      dayId={day.dayId}
      windows={day.windows}
      selected={state.window}
      errorId={errorId}
      onChoose={onWindow}
    />
  ) : (
    prompt
  )
}
