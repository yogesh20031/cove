import 'server-only'
import { env } from '@/env'
import type { BookingSink } from '../types'
import { emailSink } from './email'

// 'log' accepts without sending (development); 'fail' always fails (to test what the patient sees).
const logSink: BookingSink = { deliver: async () => ({ ok: true }) }
const failSink: BookingSink = { deliver: async () => ({ ok: false, reason: 'unavailable' }) }

export function bookingSink(): BookingSink {
  if (env.BOOKING_SINK === 'fail') return failSink
  if (env.BOOKING_SINK === 'log') return logSink
  // env-schema guarantees all three are set when the sink is 'email'.
  return emailSink({
    apiKey: env.RESEND_API_KEY ?? '',
    from: env.BOOKING_EMAIL_FROM ?? '',
    to: env.BOOKING_EMAIL_TO ?? '',
  })
}
