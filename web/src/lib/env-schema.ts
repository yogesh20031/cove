import { z } from 'zod'

export const TURNSTILE_TEST_SECRET = '1x0000000000000000000000000000000AA'
const TURNSTILE_TEST_SITE_KEY = '1x00000000000000000000AA'
const DEV_SECRET = 'dev-only-secret-change-me-dev-only-secret'

// Outside production these keep a fresh checkout, CI and previews runnable without secrets.
const DEFAULTS = {
  SITE_URL: 'http://localhost:3000',
  BOOKING_MODE: 'live',
  AVAILABILITY_PROVIDER: 'mock',
  BOOKING_SINK: 'log',
  TURNSTILE_SECRET_KEY: TURNSTILE_TEST_SECRET,
  NEXT_PUBLIC_TURNSTILE_SITE_KEY: TURNSTILE_TEST_SITE_KEY,
  FORM_TOKEN_SECRET: DEV_SECRET,
} as const

const schema = z.object({
  VERCEL_ENV: z.enum(['production', 'preview', 'development']).optional(),
  SITE_URL: z.url(),
  BOOKING_MODE: z.enum(['live', 'request']),
  AVAILABILITY_PROVIDER: z.enum(['mock', 'pms']),
  BOOKING_SINK: z.enum(['email', 'log', 'fail']),
  RESEND_API_KEY: z.string().optional(),
  BOOKING_EMAIL_FROM: z.string().optional(),
  BOOKING_EMAIL_TO: z.string().optional(),
  TURNSTILE_SECRET_KEY: z.string().min(1),
  NEXT_PUBLIC_TURNSTILE_SITE_KEY: z.string().min(1),
  FORM_TOKEN_SECRET: z.string().min(32),
})

export type Env = z.infer<typeof schema>

export function parseEnv(source: Record<string, string | undefined>): Env {
  const production = source.VERCEL_ENV === 'production'
  // Empty strings (an unfilled .env line) count as unset.
  const given = Object.fromEntries(
    Object.entries(source).filter(([, value]) => value !== undefined && value !== ''),
  )
  const result = schema.safeParse(production ? given : { ...DEFAULTS, ...given })
  if (!result.success) throw new Error(`Invalid environment:\n${z.prettifyError(result.error)}`)

  const env = result.data
  const problems: string[] = []
  if (
    env.BOOKING_SINK === 'email' &&
    !(env.RESEND_API_KEY && env.BOOKING_EMAIL_FROM && env.BOOKING_EMAIL_TO)
  ) {
    problems.push('BOOKING_SINK=email needs RESEND_API_KEY, BOOKING_EMAIL_FROM and BOOKING_EMAIL_TO')
  }
  if (production) {
    if (env.BOOKING_SINK !== 'email') problems.push('production must use BOOKING_SINK=email')
    // Fake times must never reach real patients.
    if (env.BOOKING_MODE === 'live' && env.AVAILABILITY_PROVIDER !== 'pms') {
      problems.push('production BOOKING_MODE=live needs AVAILABILITY_PROVIDER=pms')
    }
    if (
      env.TURNSTILE_SECRET_KEY === TURNSTILE_TEST_SECRET ||
      env.NEXT_PUBLIC_TURNSTILE_SITE_KEY === TURNSTILE_TEST_SITE_KEY
    ) {
      problems.push('production needs real Turnstile keys')
    }
    if (env.FORM_TOKEN_SECRET === DEV_SECRET) problems.push('production needs its own FORM_TOKEN_SECRET')
    if (!env.SITE_URL.startsWith('https://')) problems.push('production SITE_URL must use https')
  }
  if (problems.length > 0) throw new Error(`Invalid environment:\n- ${problems.join('\n- ')}`)
  return env
}
