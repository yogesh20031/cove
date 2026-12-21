import { describe, expect, it } from 'vitest'
import { money } from './format'

describe('money', () => {
  it('writes rupees as Rs with lakh grouping', () => {
    expect(money(750)).toBe('Rs\u00a0750')
    expect(money(2500)).toBe('Rs\u00a02,500')
    expect(money(240000)).toBe('Rs\u00a02,40,000')
    expect(money(12345678)).toBe('Rs\u00a01,23,45,678')
  })
})
