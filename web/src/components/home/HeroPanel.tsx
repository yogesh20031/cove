import { connection } from 'next/server'
import { env } from '@/env'
import { OfferPanel } from './OfferPanel'
import { SlotsPanel } from './SlotsPanel'

// Decided per request: the booking mode is runtime configuration and the times depend on the clock.
export async function HeroPanel() {
  await connection()
  return env.BOOKING_MODE === 'request' ? <OfferPanel /> : <SlotsPanel />
}
