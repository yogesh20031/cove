import { afterEach, describe, expect, it, vi } from 'vitest'
import { buildRequest } from '../request'
import { emailSink } from './email'

vi.mock('server-only', () => ({}))
vi.mock('../email-templates', () => ({
  practiceEmail: () => ({ subject: 'To practice', text: 'text', html: '<p>html</p>' }),
  patientEmail: () => ({ subject: 'To patient', text: 'text', html: '<p>html</p>' }),
}))

const patient = {
  name: 'Sam Lee',
  phone: '+61412345678',
  email: 'patient@example.com',
  firstVisit: true,
  nervous: false,
  note: '',
}
const request = buildRequest(
  { visitId: 'checkup', when: { kind: 'slot', dayId: '2026-12-21', time: '10:00' }, patient },
  { now: new Date('2026-12-19T23:00:00Z'), reference: 'CD-ABC234' },
)
const sink = emailSink({ apiKey: 'key', from: 'bookings@example.com', to: 'desk@example.com' })

afterEach(() => vi.unstubAllGlobals())

describe('emailSink', () => {
  it('sends the practice and patient emails in the shape Brevo expects', async () => {
    const fetchMock = vi.fn<typeof fetch>(async () => new Response(null, { status: 201 }))
    vi.stubGlobal('fetch', fetchMock)

    expect(await sink.deliver(request)).toEqual({ ok: true })
    expect(fetchMock).toHaveBeenCalledTimes(2)
    const [url, init] = fetchMock.mock.calls[0] ?? []
    expect(url).toBe('https://api.brevo.com/v3/smtp/email')
    expect(init?.headers).toMatchObject({ 'api-key': 'key' })
    expect(JSON.parse(String(init?.body))).toEqual({
      sender: { email: 'bookings@example.com', name: expect.any(String) },
      to: [{ email: 'desk@example.com' }],
      replyTo: { email: 'patient@example.com' },
      subject: 'To practice',
      textContent: 'text',
      htmlContent: '<p>html</p>',
    })
  })

  it('retries a server error once, then reports it', async () => {
    const fetchMock = vi.fn<typeof fetch>(async () => new Response(null, { status: 500 }))
    vi.stubGlobal('fetch', fetchMock)

    expect(await sink.deliver(request)).toEqual({ ok: false, reason: 'unavailable' })
    expect(fetchMock).toHaveBeenCalledTimes(2)
  })

  it('does not retry a rejected request', async () => {
    const fetchMock = vi.fn<typeof fetch>(async () => new Response(null, { status: 400 }))
    vi.stubGlobal('fetch', fetchMock)

    expect(await sink.deliver(request)).toEqual({ ok: false, reason: 'rejected' })
    expect(fetchMock).toHaveBeenCalledTimes(1)
  })
})
