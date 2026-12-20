import { PRACTICE } from '@/content/practice'
import { firstNameOf } from './request'
import { WINDOWS } from './schedule'
import { formatDayLong, formatDayShort, formatTime } from './time'
import type { BookingRequest } from './types'

export type EmailContent = { subject: string; text: string; html: string }

const ENTITIES: Readonly<Record<string, string>> = {
  '&': '&amp;',
  '<': '&lt;',
  '>': '&gt;',
  '"': '&quot;',
  "'": '&#39;',
}

export const escapeHtml = (value: string) => value.replace(/[&<>"']/g, (char) => ENTITIES[char] ?? char)

const paragraphs = (lines: readonly string[]) => lines.map((line) => `<p>${escapeHtml(line)}</p>`).join('')

/** "Mon 21 Dec 10:00am", or "Mon 21 Dec, morning". */
function shortWhen({ when }: BookingRequest) {
  const day = formatDayShort(when.dayId).replace(',', '')
  return when.kind === 'slot'
    ? `${day} ${formatTime(when.time)}`
    : `${day}, ${WINDOWS[when.window].label.toLowerCase()}`
}

export function practiceEmail(request: BookingRequest): EmailContent {
  const { reference, visit, patient, consentAt } = request
  const rows: readonly (readonly [string, string])[] = [
    ['Reference', reference],
    ['Visit', `${visit.name} (${visit.minutes} minutes)`],
    ['Requested', shortWhen(request)],
    ['Name', patient.name],
    ['Mobile', patient.phone],
    ['Email', patient.email],
    ['Patient', patient.firstVisit ? 'First visit' : 'Has been before'],
    ['Nervous', patient.nervous ? 'Yes' : 'No'],
    ['Note', patient.note || 'None'],
    ['Consent given', consentAt],
  ]
  const closing = 'This is a request. Confirm it with the patient by text.'
  const table = rows
    .map(([label, value]) => `<tr><th align="left">${label}</th><td>${escapeHtml(value)}</td></tr>`)
    .join('')
  return {
    subject: `New booking request ${reference}: ${visit.name}, ${shortWhen(request)}`,
    text: `${rows.map(([label, value]) => `${label}: ${value}`).join('\n')}\n\n${closing}`,
    html: `<table cellpadding="6">${table}</table>${paragraphs([closing])}`,
  }
}

export function patientEmail({ reference, visit, when, patient }: BookingRequest): EmailContent {
  // The address was typed by whoever filled in the form, so only a plain name is echoed back to it:
  // otherwise the form could be used to mail someone a link.
  const first = firstNameOf(patient.name)
  const greeting = /^[\p{L}'’-]{1,40}$/u.test(first) ? `Thanks, ${first}.` : 'Thanks.'
  const at = when.kind === 'slot' ? `at ${formatTime(when.time)}` : WINDOWS[when.window].phrase
  const { line1, suburb, state, postcode } = PRACTICE.address
  const lines = [
    `${greeting} We've got your request for ${visit.name} on ${formatDayLong(when.dayId)} ${at}. We'll text you within the hour to confirm it, during opening hours. This isn't a confirmed appointment yet.`,
    `${PRACTICE.name}, ${line1}, ${suburb} ${state} ${postcode}. ${PRACTICE.phone.display}.`,
    `Need to change it? Reply to this email or call. Your reference is ${reference}.`,
  ]
  return {
    subject: `We've got your request · ${PRACTICE.name}`,
    text: lines.join('\n\n'),
    html: paragraphs(lines),
  }
}
