import { describe, expect, it } from 'vitest'
import { FIELD_MESSAGES, parseBooking, validateDetails } from './schema'

const details = { name: 'Sam Lee', phone: '0412 345 678', email: 'sam@example.com', consent: 'on' }
// Sunday 20 December 2026, 10am in Sydney.
const now = new Date('2026-12-19T23:00:00Z')
const live = { ...details, visit: 'checkup', dayId: '2026-12-21', time: '10:00' }

describe('validateDetails', () => {
  it.each(['0412 345 678', '+61412345678', '(04) 1234-5678', '61412345678'])(
    'accepts the mobile %s',
    (phone) => {
      expect(validateDetails({ ...details, phone })).toEqual({})
    },
  )

  it.each(['02 9000 0000', '041234567', '04123456789', 'call me'])('rejects %s', (phone) => {
    expect(validateDetails({ ...details, phone })).toEqual({ phone: FIELD_MESSAGES.phone })
  })

  it('names every problem at once, in the words the page shows', () => {
    expect(validateDetails({ name: ' a ', phone: '', email: 'sam@', note: 'x'.repeat(501) })).toEqual({
      name: FIELD_MESSAGES.name,
      phone: FIELD_MESSAGES.phone,
      email: FIELD_MESSAGES.email,
      note: FIELD_MESSAGES.note,
      consent: FIELD_MESSAGES.consent,
    })
  })

  it('counts a posted line break once', () => {
    expect(validateDetails({ ...details, note: `${'x'.repeat(498)}\r\ny` })).toEqual({})
  })
})

describe('parseBooking', () => {
  it('normalises a live booking', () => {
    const result = parseBooking({ ...live, firstVisit: 'no', nervous: 'on' }, { mode: 'live', now })
    expect(result).toEqual({
      ok: true,
      booking: {
        visitId: 'checkup',
        when: { kind: 'slot', dayId: '2026-12-21', time: '10:00' },
        patient: {
          name: 'Sam Lee',
          phone: '+61412345678',
          email: 'sam@example.com',
          note: '',
          firstVisit: false,
          nervous: true,
        },
      },
    })
  })

  it.each([
    ['a Sunday', { dayId: '2026-12-27' }],
    ['a past day', { dayId: '2026-12-18' }],
    ['beyond the horizon', { dayId: '2027-03-01' }],
    ['a date that does not exist', { dayId: '2026-02-31' }],
    ['a time that does not exist', { time: '25:00' }],
  ])('refuses %s', (_, change) => {
    expect(parseBooking({ ...live, ...change }, { mode: 'live', now })).toEqual({
      ok: false,
      fieldErrors: { slot: FIELD_MESSAGES.slot },
    })
  })

  it('refuses a visit it does not offer', () => {
    expect(parseBooking({ ...live, visit: 'free-crown' }, { mode: 'live', now })).toEqual({
      ok: false,
      fieldErrors: { visit: FIELD_MESSAGES.visit },
    })
  })

  it('takes a time of day in request mode, only when it is offered', () => {
    const asked = { ...details, visit: 'unsure', dayId: '2026-12-21', window: 'evening' }
    expect(parseBooking(asked, { mode: 'request', now }).ok).toBe(true)
    // Friday closes at 5pm, so there is no evening.
    const friday = { ...asked, dayId: '2027-01-08' }
    expect(parseBooking({ ...friday, window: 'morning' }, { mode: 'request', now }).ok).toBe(true)
    expect(parseBooking(friday, { mode: 'request', now }).ok).toBe(false)
  })
})
