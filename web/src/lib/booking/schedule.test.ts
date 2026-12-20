import { describe, expect, it } from 'vitest'
import { mockProvider } from './availability/mock'
import { openingHours, requestDays, requestWindows } from './schedule'
import { sydneyWallTimeToUtc } from './time'

// Sunday 20 December 2026, 9am in Sydney.
const sunday = sydneyWallTimeToUtc('2026-12-20', '09:00')
const monday = (time: string) => sydneyWallTimeToUtc('2026-12-21', time)

describe('opening hours', () => {
  it('is closed on Sundays', () => {
    expect(openingHours('2026-12-20')).toBeNull()
  })
  it('is closed on a listed holiday', () => {
    expect(openingHours('2026-12-25')).toBeNull()
  })
  it('follows the weekday', () => {
    expect(openingHours('2026-12-21')).toEqual({ open: '08:00', close: '19:00' })
    expect(openingHours('2027-01-09')).toEqual({ open: '09:00', close: '14:00' })
  })
})

describe('request windows', () => {
  it('offers the parts of the day the studio is open long enough for', () => {
    expect(requestWindows('2026-12-21', sunday)).toEqual(['morning', 'afternoon', 'evening'])
    // A Friday and a Saturday.
    expect(requestWindows('2027-01-08', sunday)).toEqual(['morning', 'afternoon'])
    expect(requestWindows('2027-01-09', sunday)).toEqual(['morning', 'afternoon'])
  })
  it('drops parts of today that have ended', () => {
    expect(requestWindows('2026-12-21', monday('13:00'))).toEqual(['afternoon', 'evening'])
  })
  it('drops today altogether from 3pm', () => {
    expect(requestWindows('2026-12-21', monday('15:00'))).toEqual([])
  })
  it('lists three weeks of open days', () => {
    const days = requestDays(sunday)
    expect(days[0]?.dayId).toBe('2026-12-21')
    // 21 days, less three Sundays and four holidays.
    expect(days).toHaveLength(14)
  })
})

describe('mock diary', () => {
  const input = { fromDayId: '2026-12-21', dayCount: 7, now: monday('09:00') }

  it('gives the same answer every time', async () => {
    expect(await mockProvider.getDays(input)).toEqual(await mockProvider.getDays(input))
  })
  it('offers nothing within two hours', async () => {
    const [today] = await mockProvider.getDays(input)
    expect(today?.slots.map((slot) => slot.time)).toEqual(['11:30', '14:00', '15:30', '17:00', '18:00'])
  })
  it('agrees with itself about what is free', async () => {
    const days = await mockProvider.getDays(input)
    for (const { dayId, slots } of days) {
      for (const { time, available } of slots) {
        const query = { dayId, time, visitId: 'checkup', now: input.now } as const
        expect(await mockProvider.isAvailable(query)).toBe(available)
      }
    }
  })
})
