// A fake but stable diary for development, previews and tests. Never used in production (see env-schema).
import type { Weekday } from '@/content/practice'
import { dayRange, hasLeadTime, openingHours } from '../schedule'
import { weekdayOf } from '../time'
import type { AvailabilityDay, AvailabilityProvider, ClockTime, DayId } from '../types'

const WEEK: readonly ClockTime[] = ['08:30', '10:00', '11:30', '14:00', '15:30', '17:00', '18:00']

const TEMPLATES: Readonly<Record<Weekday, readonly ClockTime[]>> = {
  0: [],
  1: WEEK,
  2: WEEK,
  3: WEEK,
  4: WEEK,
  5: WEEK.slice(0, 5),
  6: ['09:00', '10:30', '12:00'],
}

function fnv1a(text: string) {
  let hash = 0x811c9dc5
  for (let i = 0; i < text.length; i += 1) {
    hash = Math.imul(hash ^ text.charCodeAt(i), 0x01000193)
  }
  return hash >>> 0
}

// About three in ten look taken, always the same ones.
const isBooked = (dayId: DayId, time: ClockTime) => fnv1a(dayId + time) % 10 < 3

function dayFor(dayId: DayId, now: Date): AvailabilityDay | null {
  if (!openingHours(dayId)) return null
  const slots = TEMPLATES[weekdayOf(dayId)]
    .filter((time) => hasLeadTime(dayId, time, now))
    .map((time) => ({ time, available: !isBooked(dayId, time) }))
  return slots.length > 0 ? { dayId, slots } : null
}

export const mockProvider: AvailabilityProvider = {
  async getDays({ fromDayId, dayCount, now }) {
    return dayRange(fromDayId, dayCount).flatMap((dayId) => dayFor(dayId, now) ?? [])
  },
  async isAvailable({ dayId, time, now }) {
    return dayFor(dayId, now)?.slots.some((slot) => slot.time === time && slot.available) ?? false
  },
}
