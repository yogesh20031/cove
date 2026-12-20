'use server'

// A Server Action is a public HTTP endpoint: nothing in the request is trusted. The visit's fee and length
// come from content, the day and time are checked against the diary, and no patient detail is logged.
import { headers } from 'next/headers'
import { env } from '@/env'
import { availabilityProvider } from '@/lib/booking/availability'
import { verifyFormToken } from '@/lib/booking/form-token'
import { createReference } from '@/lib/booking/reference'
import { buildRequest, toConfirmation } from '@/lib/booking/request'
import { parseBooking } from '@/lib/booking/schema'
import { bookingSink } from '@/lib/booking/sink'
import { verifyTurnstile } from '@/lib/booking/turnstile'
import type { BookingActionState, BookingRequest } from '@/lib/booking/types'
import { logError, logEvent } from '@/lib/log'

const textOf = (value: unknown) => (typeof value === 'string' ? value : '')

// What a bot that filled the hidden field sees: success, with nothing delivered.
const decoy = (): BookingActionState => ({
  status: 'requested',
  confirmation: {
    reference: createReference(),
    visitName: 'Consultation',
    visitGroup: 'consult',
    minutes: 45,
    dayLabel: '',
    firstName: '',
    when: { kind: 'window', phrase: '' },
  },
})

async function send(request: BookingRequest, now: Date): Promise<BookingActionState> {
  const { when, visit } = request
  try {
    if (when.kind === 'slot') {
      const free = await availabilityProvider().isAvailable({
        dayId: when.dayId,
        time: when.time,
        visitId: visit.id,
        now,
      })
      if (!free) return { status: 'unavailable' }
    }
    const delivery = await bookingSink().deliver(request)
    return delivery.ok ? { status: 'requested', confirmation: toConfirmation(request) } : { status: 'failed' }
  } catch (error) {
    logError('booking_delivery', error, { reference: request.reference })
    return { status: 'failed' }
  }
}

export async function submitBooking(
  _previous: BookingActionState,
  formData: FormData,
): Promise<BookingActionState> {
  const now = new Date()
  const mode = env.BOOKING_MODE
  const values = Object.fromEntries(formData)
  const finish = (state: BookingActionState, reference?: string) => {
    logEvent('booking', { outcome: state.status, mode, reference })
    return state
  }

  if (textOf(values.hp_field) !== '') return decoy()
  if (!verifyFormToken(textOf(values.formToken), now, env.FORM_TOKEN_SECRET))
    return finish({ status: 'blocked' })

  const forwarded = (await headers()).get('x-forwarded-for')
  const human = await verifyTurnstile({
    token: textOf(values['cf-turnstile-response']),
    secret: env.TURNSTILE_SECRET_KEY,
    remoteIp: forwarded?.split(',')[0]?.trim(),
  })
  if (!human) return finish({ status: 'blocked' })

  const parsed = parseBooking(values, { mode, now })
  if (!parsed.ok) return finish({ status: 'invalid', fieldErrors: parsed.fieldErrors })

  const request = buildRequest(parsed.booking, { now, reference: createReference() })
  return finish(await send(request, now), request.reference)
}
