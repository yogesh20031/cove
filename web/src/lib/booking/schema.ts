// One set of rules for the browser and the server. Messages match the prototype.
import { z } from 'zod'
import { HORIZON_DAYS, openingHours, requestWindows } from './schedule'
import { addDays, isClockTime, isDayId, sydneyToday } from './time'
import type { BookingField, ClockTime, DayId, FieldErrors, TimeWindow, VisitId } from './types'
import { isVisitId } from './visits'

// Zod otherwise probes for `eval` to speed up parsing. The content policy forbids it, and although the
// probe is caught, the browser still reports a violation on the booking page.
z.config({ jitless: true })

export const FIELD_MESSAGES: Readonly<Record<BookingField, string>> = {
  visit: 'Choose one option, or "Not sure yet".',
  slot: 'Choose a day and a time.',
  name: 'Enter your name.',
  phone: 'Enter an Australian mobile, like 0412 345 678.',
  email: 'Enter an email address, like name@example.com.',
  note: 'Keep this under 500 characters.',
  consent: 'Tick the box so we can contact you.',
}

const text = (message: string) => z.string({ error: message })

const detailsSchema = z.object({
  name: text(FIELD_MESSAGES.name).trim().min(2, FIELD_MESSAGES.name).max(100, FIELD_MESSAGES.name),
  phone: text(FIELD_MESSAGES.phone)
    .transform((value) => value.replace(/[\s()-]/g, ''))
    .pipe(z.string().regex(/^(?:\+?61|0)4\d{8}$/, FIELD_MESSAGES.phone))
    .transform((value) => `+61${value.slice(-9)}`),
  email: text(FIELD_MESSAGES.email)
    .trim()
    .max(254, FIELD_MESSAGES.email)
    .pipe(z.email({ error: FIELD_MESSAGES.email })),
  // A form posts CRLF line breaks; count them once, as the textarea does.
  note: z
    .string()
    .default('')
    .transform((value) => value.replaceAll('\r\n', '\n').trim())
    .pipe(z.string().max(500, FIELD_MESSAGES.note)),
  consent: z.literal('on', { error: FIELD_MESSAGES.consent }),
  firstVisit: z.enum(['yes', 'no']).catch('yes'),
  nervous: z.string().optional(),
})

const isBookingField = (value: unknown): value is BookingField =>
  typeof value === 'string' && Object.hasOwn(FIELD_MESSAGES, value)

function firstMessages(issues: readonly z.core.$ZodIssue[]) {
  const errors: FieldErrors = {}
  for (const { path, message } of issues) {
    const field = path[0]
    if (isBookingField(field)) errors[field] ??= message
  }
  return errors
}

export function validateDetails(values: Readonly<Record<string, unknown>>): FieldErrors {
  const result = detailsSchema.safeParse(values)
  return result.success ? {} : firstMessages(result.error.issues)
}

export type ParsedBooking = {
  visitId: VisitId
  when: { kind: 'slot'; dayId: DayId; time: ClockTime } | { kind: 'window'; dayId: DayId; window: TimeWindow }
  patient: { name: string; phone: string; email: string; firstVisit: boolean; nervous: boolean; note: string }
}

type Context = { mode: 'live' | 'request'; now: Date }

// Checks the day and time against the diary rules. Whether a live slot is still free is the provider's call.
function parseWhen(
  values: Readonly<Record<string, unknown>>,
  { mode, now }: Context,
): ParsedBooking['when'] | null {
  const { dayId, time } = values
  if (typeof dayId !== 'string' || !isDayId(dayId)) return null
  const today = sydneyToday(now)
  if (dayId < today || dayId > addDays(today, HORIZON_DAYS[mode] - 1) || !openingHours(dayId)) return null
  if (mode === 'live') {
    return typeof time === 'string' && isClockTime(time) ? { kind: 'slot', dayId, time } : null
  }
  const window = requestWindows(dayId, now).find((id) => id === values.window)
  return window ? { kind: 'window', dayId, window } : null
}

export function parseBooking(
  values: Readonly<Record<string, unknown>>,
  context: Context,
): { ok: true; booking: ParsedBooking } | { ok: false; fieldErrors: FieldErrors } {
  const details = detailsSchema.safeParse(values)
  const visitId = isVisitId(values.visit) ? values.visit : null
  const when = parseWhen(values, context)

  if (!details.success || !visitId || !when) {
    return {
      ok: false,
      fieldErrors: {
        ...(visitId ? {} : { visit: FIELD_MESSAGES.visit }),
        ...(when ? {} : { slot: FIELD_MESSAGES.slot }),
        ...(details.success ? {} : firstMessages(details.error.issues)),
      },
    }
  }

  const { name, phone, email, note, firstVisit, nervous } = details.data
  return {
    ok: true,
    booking: {
      visitId,
      when,
      patient: { name, phone, email, note, firstVisit: firstVisit === 'yes', nervous: nervous === 'on' },
    },
  }
}
