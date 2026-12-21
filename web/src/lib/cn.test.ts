import { describe, expect, it } from 'vitest'
import { cn } from './cn'

describe('cn', () => {
  it('keeps a custom size next to a colour', () => {
    expect(cn('text-display text-ink')).toBe('text-display text-ink')
  })
  it('lets the later custom size win', () => {
    expect(cn('text-title', 'text-display')).toBe('text-display')
  })
  it('merges custom spacing', () => {
    expect(cn('px-gutter', 'px-4')).toBe('px-4')
  })
  it('merges brand colours', () => {
    expect(cn('bg-forest', 'bg-ivory')).toBe('bg-ivory')
  })
})
