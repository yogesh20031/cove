import { PRACTICE } from '@/content/practice'
import { addDays, sydneyNowTime, sydneyToday, sydneyWallTimeToUtc, weekdayOf } from './time'
import type { ClockTime, DayId, RequestDay, TimeWindow } from './types'

export const HORIZON_DAYS = { live: 28, request: 21 } as const

// No live slot starts sooner than this.
const LEAD_MS = 2 * 60 * 60 * 1000
// After this, today can no longer be confirmed by text in time.
const SAME_DAY_CUTOFF: ClockTime = '15:00'
const MIN_WINDOW_MINUTES = 60

export const WINDOWS: Readonly<Record<TimeWindow, { label: string; phrase: string }>> = {
  morning: { label: 'Morning', phrase: 'in the morning' },
  afternoon: { label: 'Afternoon', phrase: 'in the afternoon' },
  evening: { label: 'Evening', phrase: 'in the evening' },
}

// Bounds of each part of the day before opening hours clip them.
const WINDOW_BOUNDS: readonly { id: TimeWindow; from: ClockTime; to: ClockTime }[] = [
  { id: 'morning', from: '00:00', to: '12:00' },
  { id: 'afternoon', from: '12:00', to: '17:00' },
  { id: 'evening', from: '17:00', to: '23:59' },
]

export function openingHours(dayId: DayId) {
  if (PRACTICE.closures.includes(dayId)) return null
  const weekday = weekdayOf(dayId)
  const row = PRACTICE.hours.find((hours) => hours.days.includes(weekday))
  return row?.open ? { open: row.open, close: row.close } : null
}

const minutes = (time: ClockTime) => Number(time.slice(0, 2)) * 60 + Number(time.slice(3, 5))

export function dayRange(from: DayId, count: number) {
  return Array.from({ length: count }, (_, i) => addDays(from, i))
}

export const hasLeadTime = (dayId: DayId, time: ClockTime, now: Date) =>
  sydneyWallTimeToUtc(dayId, time).getTime() - now.getTime() >= LEAD_MS

/** The hours a part of the day covers on that date, e.g. Saturday afternoon is 12:00 to 14:00. */
export function windowRange(dayId: DayId, window: TimeWindow) {
  const hours = openingHours(dayId)
  const bounds = WINDOW_BOUNDS.find(({ id }) => id === window)
  if (!hours || !bounds) return null
  return {
    from: minutes(bounds.from) > minutes(hours.open) ? bounds.from : hours.open,
    to: minutes(bounds.to) < minutes(hours.close) ? bounds.to : hours.close,
  }
}

/** The parts of a day someone can ask for. */
export function requestWindows(dayId: DayId, now: Date): TimeWindow[] {
  const hours = openingHours(dayId)
  if (!hours) return []
  const today = sydneyToday(now)
  if (dayId < today) return []
  const nowTime = sydneyNowTime(now)
  if (dayId === today && nowTime >= SAME_DAY_CUTOFF) return []
  return WINDOW_BOUNDS.filter(({ from, to }) => {
    const start = Math.max(minutes(from), minutes(hours.open))
    const end = Math.min(minutes(to), minutes(hours.close))
    if (end - start < MIN_WINDOW_MINUTES) return false
    return dayId !== today || end > minutes(nowTime)
  }).map(({ id }) => id)
}

export function requestDays(now: Date): RequestDay[] {
  return dayRange(sydneyToday(now), HORIZON_DAYS.request)
    .map((dayId) => ({ dayId, windows: requestWindows(dayId, now) }))
    .filter((day) => day.windows.length > 0)
}
