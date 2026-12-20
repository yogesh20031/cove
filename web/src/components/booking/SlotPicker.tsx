import { formatTime } from '@/lib/booking/time'
import type { ClockTime, Slot } from '@/lib/booking/types'
import { cn } from '@/lib/cn'
import styles from './booking.module.css'
import { TimeChip } from './TimeChip'

type SlotPickerProps = {
  slots: readonly Slot[]
  selected: ClockTime | null
  errorId?: string
  onChoose: (time: ClockTime) => void
}

// 'HH:mm' strings sort like times.
const PERIODS = [
  { name: 'Morning', from: '00:00', to: '12:00' },
  { name: 'Afternoon', from: '12:00', to: '17:00' },
  { name: 'Evening', from: '17:00', to: '24:00' },
]

export function SlotPicker({ slots, selected, errorId, onChoose }: SlotPickerProps) {
  return PERIODS.map(({ name, from, to }) => {
    const times = slots.filter(({ time }) => time >= from && time < to)
    if (times.length === 0) return null
    return (
      <fieldset key={name}>
        <legend className="mb-2.5 text-label font-semibold text-ink-soft">{name}</legend>
        <div className={cn('gap-2 flex flex-wrap', styles.forward)}>
          {times.map(({ time, available }) => (
            <TimeChip
              key={time}
              name="time-option"
              label={formatTime(time)}
              hidden={available ? undefined : '(booked)'}
              checked={time === selected}
              disabled={!available}
              errorId={errorId}
              onChoose={() => onChoose(time)}
            />
          ))}
        </div>
      </fieldset>
    )
  })
}
