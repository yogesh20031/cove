import { shortTime } from '@/content/format'
import { WINDOWS, windowRange } from '@/lib/booking/schedule'
import type { DayId, TimeWindow } from '@/lib/booking/types'
import { TimeChip } from './TimeChip'

type WindowPickerProps = {
  dayId: DayId
  windows: readonly TimeWindow[]
  selected: TimeWindow | null
  errorId?: string
  onChoose: (window: TimeWindow) => void
}

export function WindowPicker({ dayId, windows, selected, errorId, onChoose }: WindowPickerProps) {
  return (
    <fieldset>
      <legend className="mb-2.5 text-label font-semibold text-ink-soft">Preferred time</legend>
      <div className="gap-2 flex flex-wrap">
        {windows.map((window) => {
          const range = windowRange(dayId, window)
          const hours = range ? `, ${shortTime(range.from)} to ${shortTime(range.to)}` : ''
          return (
            <TimeChip
              key={window}
              name="window-option"
              label={`${WINDOWS[window].label}${hours}`}
              checked={window === selected}
              errorId={errorId}
              onChoose={() => onChoose(window)}
            />
          )
        })}
      </div>
    </fieldset>
  )
}
