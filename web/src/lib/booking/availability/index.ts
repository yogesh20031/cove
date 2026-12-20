// Call only at request time (after `await connection()`): the answer depends on the clock and the env.
import 'server-only'
import { env } from '@/env'
import { HORIZON_DAYS, requestDays } from '../schedule'
import { sydneyToday } from '../time'
import type { BookingOptions, OpenSlot } from '../types'
import { mockProvider } from './mock'
import { pmsProvider } from './pms'

export const availabilityProvider = () => (env.AVAILABILITY_PROVIDER === 'pms' ? pmsProvider : mockProvider)

export async function getBookingOptions(now: Date): Promise<BookingOptions> {
  if (env.BOOKING_MODE === 'request') return { mode: 'request', days: requestDays(now) }
  const days = await availabilityProvider().getDays({
    fromDayId: sydneyToday(now),
    dayCount: HORIZON_DAYS.live,
    now,
  })
  return { mode: 'live', days }
}

export async function getFirstOpenSlots(now: Date, count: number): Promise<OpenSlot[]> {
  const days = await availabilityProvider().getDays({ fromDayId: sydneyToday(now), dayCount: 14, now })
  return days
    .flatMap(({ dayId, slots }) =>
      slots.filter((slot) => slot.available).map(({ time }) => ({ dayId, time })),
    )
    .slice(0, count)
}
