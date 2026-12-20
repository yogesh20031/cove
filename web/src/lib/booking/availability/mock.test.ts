import { describe, expect, it } from 'vitest'
import { sydneyWallTimeToUtc, weekdayOf } from '../time'
import { mockProvider } from './mock'

// Monday 21 December 2026, 9am in Sydney.
const now = new Date('2026-12-20T22:00:00Z')
const input = { fromDayId: '2026-12-21', dayCount: 14, now }

describe('mock diary', () => {
  it('gives the same answer every time', async () => {
    expect(await mockProvider.getDays(input)).toEqual(await mockProvider.getDays(input))
  })

  it('closes on Sundays and keeps two hours’ notice', async () => {
    const days = await mockProvider.getDays(input)
    expect(days.some((day) => weekdayOf(day.dayId) === 0)).toBe(false)
    for (const { dayId, slots } of days) {
      for (const { time } of slots) {
        expect(sydneyWallTimeToUtc(dayId, time).getTime() - now.getTime()).toBeGreaterThanOrEqual(
          2 * 3_600_000,
        )
      }
    }
  })

  it('agrees with itself about what is free', async () => {
    const [day] = await mockProvider.getDays(input)
    for (const { time, available } of day?.slots ?? []) {
      const answer = await mockProvider.isAvailable({ dayId: day?.dayId ?? '', time, visitId: 'unsure', now })
      expect(answer).toBe(available)
    }
  })
})
