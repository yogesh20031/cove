import { afterAll, describe, expect, it } from 'vitest'
import {
  addDays,
  formatDayLong,
  formatDayShort,
  formatTime,
  isDayId,
  sydneyNowTime,
  sydneyToday,
  sydneyWallTimeToUtc,
  weekdayOf,
} from './time'

const originalTz = process.env.TZ
afterAll(() => {
  process.env.TZ = originalTz
})

// The machine's own timezone must never leak into a booking.
describe.each(['America/New_York', 'Australia/Sydney', 'Europe/London'])(
  'Sydney time (machine in %s)',
  (tz) => {
    const iso = (dayId: string, time: string) => {
      process.env.TZ = tz
      return sydneyWallTimeToUtc(dayId, time).toISOString()
    }

    it('uses daylight time in summer (+11)', () => {
      expect(iso('2026-12-21', '10:00')).toBe('2026-12-20T23:00:00.000Z')
    })
    it('uses standard time in winter (+10)', () => {
      expect(iso('2026-06-15', '10:00')).toBe('2026-06-15T00:00:00.000Z')
    })
    it('handles the day daylight saving starts', () => {
      expect(iso('2026-10-04', '09:00')).toBe('2026-10-03T22:00:00.000Z')
      expect(iso('2026-10-03', '09:00')).toBe('2026-10-02T23:00:00.000Z')
    })
    it('handles the day daylight saving ends', () => {
      expect(iso('2026-04-05', '09:00')).toBe('2026-04-04T23:00:00.000Z')
      expect(iso('2026-04-04', '09:00')).toBe('2026-04-03T22:00:00.000Z')
    })
    it('knows today in Sydney even when UTC is still yesterday', () => {
      process.env.TZ = tz
      const now = new Date('2026-12-20T20:30:00.000Z')
      expect(sydneyToday(now)).toBe('2026-12-21')
      expect(sydneyNowTime(now)).toBe('07:30')
    })
  },
)

describe('calendar helpers', () => {
  it('adds days across month and year ends', () => {
    expect(addDays('2026-01-31', 1)).toBe('2026-02-01')
    expect(addDays('2026-12-31', 1)).toBe('2027-01-01')
  })
  it('knows the weekday', () => {
    expect(weekdayOf('2026-12-21')).toBe(1)
    expect(weekdayOf('2026-12-20')).toBe(0)
  })
  it('rejects dates that do not exist', () => {
    expect(isDayId('2026-02-28')).toBe(true)
    expect(isDayId('2026-02-31')).toBe(false)
    expect(isDayId('next tuesday')).toBe(false)
  })
  it('formats days and times the same everywhere', () => {
    expect(formatDayLong('2026-12-21')).toBe('Monday 21 December')
    expect(formatDayShort('2026-12-21')).toBe('Mon, 21 Dec')
    expect(['00:00', '12:00', '12:30', '18:00'].map(formatTime)).toEqual([
      '12:00am',
      '12:00pm',
      '12:30pm',
      '6:00pm',
    ])
  })
})
