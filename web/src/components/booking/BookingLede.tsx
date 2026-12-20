// The wording depends on the booking mode, which is read when the request arrives.
import { connection } from 'next/server'
import { BOOKING_COPY } from '@/content/booking'
import { env } from '@/env'

export async function BookingLede() {
  await connection()
  return env.BOOKING_MODE === 'request' ? BOOKING_COPY.ledeRequest : BOOKING_COPY.ledeLive
}
