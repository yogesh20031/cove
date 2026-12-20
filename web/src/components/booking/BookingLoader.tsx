import { connection } from 'next/server'
import { env } from '@/env'
import { getBookingOptions } from '@/lib/booking/availability'
import { issueFormToken } from '@/lib/booking/form-token'
import { initialState, type SearchParams } from '@/lib/booking/reducer'
import { BookingFlow } from './BookingFlow'

export async function BookingLoader({ searchParams }: { searchParams: Promise<SearchParams> }) {
  // Everything below depends on the clock, so none of it may be prerendered.
  await connection()
  const now = new Date()
  const [params, options] = await Promise.all([searchParams, getBookingOptions(now)])
  return (
    <BookingFlow
      options={options}
      initial={initialState(options, params)}
      formToken={issueFormToken(now, env.FORM_TOKEN_SECRET)}
      turnstileSiteKey={env.NEXT_PUBLIC_TURNSTILE_SITE_KEY}
    />
  )
}
