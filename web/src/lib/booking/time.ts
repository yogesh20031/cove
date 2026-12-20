// Servers run in UTC and patients may be anywhere. Every date and time in the booking system is a Sydney
// wall-clock value, converted to UTC only for the calendar file and the email.
import type { Weekday } from '@/content/practice'
import type { ClockTime, DayId } from './types'

const sydneyParts = new Intl.DateTimeFormat('en-AU', {
  timeZone: 'Australia/Sydney',
  hourCycle: 'h23',
  year: 'numeric',
  month: 'numeric',
  day: 'numeric',
  hour: 'numeric',
  minute: 'numeric',
})

type Parts = { year: number; month: number; day: number; hour: number; minute: number }

function partsAt(ms: number): Parts {
  const parts: Parts = { year: 0, month: 0, day: 0, hour: 0, minute: 0 }
  for (const { type, value } of sydneyParts.formatToParts(new Date(ms))) {
    if (type === 'year' || type === 'month' || type === 'day' || type === 'hour' || type === 'minute') {
      parts[type] = Number(value)
    }
  }
  return parts
}

// How far Sydney's clock is ahead of UTC at an instant (changes with daylight saving).
function sydneyOffset(ms: number) {
  const p = partsAt(ms)
  return Date.UTC(p.year, p.month - 1, p.day, p.hour % 24, p.minute) - ms
}

const pad = (n: number) => String(n).padStart(2, '0')
const toDayId = (year: number, month: number, day: number) => `${year}-${pad(month)}-${pad(day)}`

function utcDay(dayId: DayId) {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(dayId)
  if (!match) throw new RangeError(`Not a day: ${dayId}`)
  const [, year, month, day] = match
  return new Date(Date.UTC(Number(year), Number(month) - 1, Number(day)))
}

const CLOCK = /^([01]\d|2[0-3]):([0-5]\d)$/

export const isClockTime = (value: string) => CLOCK.test(value)

function clockParts(time: ClockTime) {
  const match = CLOCK.exec(time)
  if (!match) throw new RangeError(`Not a time: ${time}`)
  return { hour: Number(match[1]), minute: Number(match[2]) }
}

/** True for a real calendar date; 2026-02-31 is not one. */
export function isDayId(value: string) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false
  const date = utcDay(value)
  return toDayId(date.getUTCFullYear(), date.getUTCMonth() + 1, date.getUTCDate()) === value
}

export function sydneyWallTimeToUtc(dayId: DayId, time: ClockTime) {
  const { hour, minute } = clockParts(time)
  const wall = utcDay(dayId).getTime() + (hour * 60 + minute) * 60_000
  // Second pass picks the right offset on the night the clocks change.
  return new Date(wall - sydneyOffset(wall - sydneyOffset(wall)))
}

export function sydneyToday(now: Date): DayId {
  const { year, month, day } = partsAt(now.getTime())
  return toDayId(year, month, day)
}

export function sydneyNowTime(now: Date): ClockTime {
  const { hour, minute } = partsAt(now.getTime())
  return `${pad(hour % 24)}:${pad(minute)}`
}

export function addDays(dayId: DayId, count: number): DayId {
  const date = utcDay(dayId)
  date.setUTCDate(date.getUTCDate() + count)
  return toDayId(date.getUTCFullYear(), date.getUTCMonth() + 1, date.getUTCDate())
}

const WEEKDAYS: readonly Weekday[] = [0, 1, 2, 3, 4, 5, 6]

export const weekdayOf = (dayId: DayId): Weekday => WEEKDAYS[utcDay(dayId).getUTCDay()] ?? 0

// Written out rather than formatted with Intl: browsers and servers disagree about commas, and the two
// renders must match.
const DAY_NAMES = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday']
const MONTH_NAMES = [
  'January',
  'February',
  'March',
  'April',
  'May',
  'June',
  'July',
  'August',
  'September',
  'October',
  'November',
  'December',
]

export function dayParts(dayId: DayId) {
  const date = utcDay(dayId)
  const weekday = DAY_NAMES[date.getUTCDay()] ?? ''
  const month = MONTH_NAMES[date.getUTCMonth()] ?? ''
  return {
    weekday,
    weekdayShort: weekday.slice(0, 3),
    day: date.getUTCDate(),
    month,
    monthShort: month.slice(0, 3),
    year: date.getUTCFullYear(),
  }
}

/** "Monday 21 December" */
export function formatDayLong(dayId: DayId) {
  const { weekday, day, month } = dayParts(dayId)
  return `${weekday} ${day} ${month}`
}

/** "Mon, 21 Dec" */
export function formatDayShort(dayId: DayId) {
  const { weekdayShort, day, monthShort } = dayParts(dayId)
  return `${weekdayShort}, ${day} ${monthShort}`
}

/** "2:30pm" */
export function formatTime(time: ClockTime) {
  const { hour, minute } = clockParts(time)
  return `${hour % 12 || 12}:${pad(minute)}${hour < 12 ? 'am' : 'pm'}`
}
