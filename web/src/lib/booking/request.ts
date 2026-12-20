import { WINDOWS } from './schedule'
import type { ParsedBooking } from './schema'
import { formatDayLong, formatTime, sydneyWallTimeToUtc } from './time'
import type { BookingRequest, Confirmation } from './types'
import { getVisit } from './visits'

export function buildRequest(booking: ParsedBooking, { now, reference }: { now: Date; reference: string }) {
  const visit = getVisit(booking.visitId)
  const { when } = booking
  const request: BookingRequest = {
    reference,
    visit,
    when: when.kind === 'window' ? when : { ...when, ...slotBounds(when.dayId, when.time, visit.minutes) },
    patient: booking.patient,
    consentAt: now.toISOString(),
  }
  return request
}

function slotBounds(dayId: string, time: string, minutes: number) {
  const start = sydneyWallTimeToUtc(dayId, time)
  return { startUtc: start.toISOString(), endUtc: new Date(start.getTime() + minutes * 60_000).toISOString() }
}

export const firstNameOf = (name: string) => name.trim().split(/\s+/)[0] ?? ''

export function toConfirmation({ reference, visit, when, patient }: BookingRequest): Confirmation {
  return {
    reference,
    visitName: visit.name,
    visitGroup: visit.group,
    minutes: visit.minutes,
    dayLabel: formatDayLong(when.dayId),
    firstName: firstNameOf(patient.name),
    when:
      when.kind === 'slot'
        ? { kind: 'slot', timeLabel: formatTime(when.time), startUtc: when.startUtc, endUtc: when.endUtc }
        : { kind: 'window', phrase: WINDOWS[when.window].phrase },
  }
}
