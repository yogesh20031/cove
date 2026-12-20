import { describe, expect, it } from 'vitest'
import { issueFormToken, verifyFormToken } from './form-token'

const secret = 'a-test-secret-that-is-long-enough-123456'
const issued = new Date('2026-12-20T00:00:00Z')
const after = (seconds: number) => new Date(issued.getTime() + seconds * 1000)
const token = issueFormToken(issued, secret)

describe('form token', () => {
  it('passes once the form could have been filled in', () => {
    expect(verifyFormToken(token, after(5), secret)).toBe(true)
  })

  it.each([
    ['instant', 1],
    ['stale', 2 * 60 * 60 + 1],
  ])('refuses an %s submission', (_, seconds) => {
    expect(verifyFormToken(token, after(seconds), secret)).toBe(false)
  })

  it('refuses a changed time, a wrong key and junk', () => {
    const [, signature] = token.split('.')
    expect(verifyFormToken(`${issued.getTime() - 60_000}.${signature}`, after(5), secret)).toBe(false)
    expect(verifyFormToken(token, after(5), `${secret}x`)).toBe(false)
    expect(verifyFormToken('', after(5), secret)).toBe(false)
    expect(verifyFormToken(`${token}.more`, after(5), secret)).toBe(false)
  })
})
