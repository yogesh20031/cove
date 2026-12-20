// TODO: connect the practice's management software once it is known (plan.md section 24).
import type { AvailabilityProvider } from '../types'

const notConnected = async (): Promise<never> => {
  throw new Error('The practice software adapter is not connected yet. Use BOOKING_MODE=request.')
}

export const pmsProvider: AvailabilityProvider = { getDays: notConnected, isAvailable: notConnected }
