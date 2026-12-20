import { describe, expect, it } from 'vitest'
import { parseEnv } from './env-schema'

const production = {
  VERCEL_ENV: 'production',
  SITE_URL: 'https://example.com.au',
  BOOKING_MODE: 'request',
  AVAILABILITY_PROVIDER: 'mock',
  BOOKING_SINK: 'email',
  RESEND_API_KEY: 'key',
  BOOKING_EMAIL_FROM: 'bookings@example.com.au',
  BOOKING_EMAIL_TO: 'front@example.com.au',
  TURNSTILE_SECRET_KEY: 'real-secret',
  NEXT_PUBLIC_TURNSTILE_SITE_KEY: 'real-site-key',
  FORM_TOKEN_SECRET: 'a'.repeat(40),
}

describe('parseEnv', () => {
  it('runs with defaults outside production', () => {
    expect(parseEnv({}).BOOKING_SINK).toBe('log')
  })

  it('accepts a complete production setup', () => {
    expect(parseEnv(production).BOOKING_MODE).toBe('request')
  })

  it('never shows mock times to real patients', () => {
    expect(() => parseEnv({ ...production, BOOKING_MODE: 'live' })).toThrow(/AVAILABILITY_PROVIDER=pms/)
  })

  it('rejects dev stand-ins in production', () => {
    expect(() => parseEnv({ ...production, BOOKING_SINK: 'log' })).toThrow(/BOOKING_SINK=email/)
    expect(() =>
      parseEnv({ ...production, TURNSTILE_SECRET_KEY: '1x0000000000000000000000000000000AA' }),
    ).toThrow(/Turnstile/)
    expect(() => parseEnv({ ...production, SITE_URL: 'http://example.com.au' })).toThrow(/https/)
  })

  it('needs email settings for the email sink', () => {
    expect(() => parseEnv({ BOOKING_SINK: 'email' })).toThrow(/RESEND_API_KEY/)
  })
})
