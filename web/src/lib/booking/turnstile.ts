import 'server-only'
import { TURNSTILE_TEST_SECRET } from '@/lib/env-schema'

const VERIFY_URL = 'https://challenges.cloudflare.com/turnstile/v0/siteverify'

type Check = { token: string; secret: string; remoteIp?: string }

export async function verifyTurnstile({ token, secret, remoteIp }: Check) {
  // Cloudflare's test secret always passes, so don't make tests depend on the network. Production refuses
  // to start with it (env-schema).
  if (secret === TURNSTILE_TEST_SECRET) return true
  if (!token) return false
  const body = new URLSearchParams({ secret, response: token })
  if (remoteIp) body.set('remoteip', remoteIp)
  try {
    const response = await fetch(VERIFY_URL, { method: 'POST', body, signal: AbortSignal.timeout(10_000) })
    const result: unknown = await response.json()
    return typeof result === 'object' && result !== null && 'success' in result && result.success === true
  } catch {
    return false
  }
}
