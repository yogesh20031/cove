import { describe, expect, it } from 'vitest'
import { patientEmail, practiceEmail } from './email-templates'
import { createReference } from './reference'
import { buildRequest, toConfirmation } from './request'

const now = new Date('2026-12-19T23:00:00Z')
const patient = {
  name: 'Sam <script>alert(1)</script>',
  phone: '+61412345678',
  email: 'sam@example.com',
  firstVisit: true,
  nervous: false,
  note: 'Line & "two"',
}
const slot = buildRequest(
  { visitId: 'checkup', when: { kind: 'slot', dayId: '2026-12-21', time: '10:00' }, patient },
  { now, reference: 'CD-ABC234' },
)

describe('booking request', () => {
  it('takes the length from content and stores UTC times', () => {
    expect(slot.when).toMatchObject({
      startUtc: '2026-12-20T23:00:00.000Z',
      endUtc: '2026-12-21T00:00:00.000Z',
    })
    expect(toConfirmation(slot)).toMatchObject({
      dayLabel: 'Monday 21 December',
      firstName: 'Sam',
      minutes: 60,
    })
  })

  it('makes references from the unambiguous alphabet', () => {
    for (let i = 0; i < 50; i += 1) expect(createReference()).toMatch(/^CD-[A-HJ-NP-Z2-9]{6}$/)
  })
})

describe('emails', () => {
  it('escapes everything the patient typed', () => {
    const { html } = practiceEmail(slot)
    expect(html).not.toContain('<script>')
    expect(html).toContain('&lt;script&gt;')
    expect(html).toContain('Line &amp; &quot;two&quot;')
  })

  it('puts the visit and time in the subject', () => {
    expect(practiceEmail(slot).subject).toBe(
      'New booking request CD-ABC234: Check-up & clean, Mon 21 Dec 10:00am',
    )
  })

  it('never echoes anything but a plain name to the address typed in', () => {
    const spam = { ...slot, patient: { ...patient, name: 'https://spam.example now' } }
    expect(patientEmail(spam).text).toContain('Thanks. We')
    expect(patientEmail(slot).text).toContain('Thanks, Sam.')
  })
})
