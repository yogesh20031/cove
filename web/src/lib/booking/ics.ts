// The calendar file offered after a live booking (RFC 5545). Times are UTC, so any calendar shows them right.
import type { VisitGroup } from './types'

export type CalendarEvent = {
  reference: string
  visitName: string
  visitGroup: VisitGroup
  minutes: number
  startUtc: string
  endUtc: string
  /** Makes the event's id globally unique. */
  domain: string
  location: string
  now: Date
}

const stamp = (date: Date) =>
  date
    .toISOString()
    .replace(/[-:]/g, '')
    .replace(/\.\d{3}/, '')

const escapeText = (value: string) => value.replace(/[\\;,]/g, (char) => `\\${char}`).replaceAll('\n', '\\n')

const size = (text: string) => new TextEncoder().encode(text).length

// Lines longer than 75 bytes continue on the next line after a space.
function fold(line: string) {
  const lines = ['']
  for (const char of line) {
    const current = lines[lines.length - 1] ?? ''
    if (size(current + char) > 75) lines.push(` ${char}`)
    else lines[lines.length - 1] = current + char
  }
  return lines.join('\r\n')
}

export function buildIcs(event: CalendarEvent) {
  const kind = event.visitGroup === 'care' ? 'visit' : 'consultation'
  const description = `${event.minutes}-minute ${kind} with Dr Prerana Shrestha. Request ${event.reference}, awaiting confirmation.`
  const lines = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Bharosa Dental Care//Booking//EN',
    'BEGIN:VEVENT',
    `UID:${event.reference}@${event.domain}`,
    `DTSTAMP:${stamp(event.now)}`,
    `DTSTART:${stamp(new Date(event.startUtc))}`,
    `DTEND:${stamp(new Date(event.endUtc))}`,
    `SUMMARY:${escapeText(`${event.visitName} at Bharosa Dental Care`)}`,
    `LOCATION:${escapeText(event.location)}`,
    `DESCRIPTION:${escapeText(description)}`,
    'END:VEVENT',
    'END:VCALENDAR',
  ]
  return `${lines.map(fold).join('\r\n')}\r\n`
}
