import { describe, expect, it } from 'vitest'
import { buildIcs } from './ics'

const ics = buildIcs({
  reference: 'CD-ABC234',
  visitName: 'Children’s check-up',
  visitGroup: 'care',
  minutes: 30,
  startUtc: '2026-12-20T23:00:00.000Z',
  endUtc: '2026-12-20T23:30:00.000Z',
  domain: 'example.com',
  location: 'Level 1, 12 Notts Avenue; Bondi Beach',
  now: new Date('2026-12-19T23:00:00Z'),
})

describe('calendar file', () => {
  it('stamps in UTC and ends every line with CRLF', () => {
    expect(ics).toContain('DTSTART:20261220T230000Z\r\nDTEND:20261220T233000Z\r\n')
    expect(ics.split('\r\n').join('')).not.toContain('\n')
  })

  it('escapes commas and semicolons', () => {
    expect(ics).toContain('LOCATION:Level 1\\, 12 Notts Avenue\\; Bondi Beach')
  })

  it('folds long lines at 75 bytes without losing text', () => {
    for (const line of ics.split('\r\n'))
      expect(new TextEncoder().encode(line).length).toBeLessThanOrEqual(75)
    expect(ics.replaceAll('\r\n ', '')).toContain('Request CD-ABC234\\, awaiting confirmation.')
  })
})
