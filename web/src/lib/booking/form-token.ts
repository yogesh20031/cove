// A signed timestamp posted with the form: scripts tend to submit instantly, or replay an old page.
import 'server-only'
import { createHmac, timingSafeEqual } from 'node:crypto'

const MIN_AGE_MS = 3_000
const MAX_AGE_MS = 2 * 60 * 60 * 1000

const sign = (issuedAt: string, secret: string) =>
  createHmac('sha256', secret).update(issuedAt).digest('base64url')

export function issueFormToken(now: Date, secret: string) {
  const issuedAt = String(now.getTime())
  return `${issuedAt}.${sign(issuedAt, secret)}`
}

export function verifyFormToken(token: string, now: Date, secret: string) {
  const [issuedAt = '', signature = '', ...rest] = token.split('.')
  if (rest.length > 0 || !/^\d+$/.test(issuedAt)) return false
  const expected = Buffer.from(sign(issuedAt, secret))
  const given = Buffer.from(signature)
  if (given.length !== expected.length || !timingSafeEqual(given, expected)) return false
  const age = now.getTime() - Number(issuedAt)
  return age >= MIN_AGE_MS && age <= MAX_AGE_MS
}
