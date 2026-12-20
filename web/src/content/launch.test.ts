import { describe, expect, it } from 'vitest'
import { DENTIST } from './dentist'
import { EMERGENCY } from './emergency'
import { CARE_SECTIONS } from './everyday-care'
import { EVERYDAY_PRICES, TREATMENT_PRICES } from './fees'
import { FUNDS } from './funds'
import { LEGAL_IS_PLACEHOLDER } from './legal'
import { PRACTICE } from './practice'
import { SMILE_STUDY } from './smile-study'
import { SOCIALS } from './socials'
import { TREATMENTS } from './treatments'

// The gate before the real domain points here. Run with `pnpm check:launch`.
describe.runIf(process.env.LAUNCH_CHECK === '1')('launch readiness', () => {
  it('has real practice details', () => {
    expect(PRACTICE.placeholder).toBe(false)
    expect(PRACTICE.email.endsWith('example.com')).toBe(false)
    expect(PRACTICE.phone.display).not.toBe('02 9000 0000')
  })

  it('has no placeholder content left', () => {
    const items = [
      DENTIST,
      EMERGENCY,
      FUNDS,
      ...CARE_SECTIONS,
      ...TREATMENTS,
      ...EVERYDAY_PRICES.rows,
      ...TREATMENT_PRICES.rows,
    ]
    expect(items.filter((item) => item.placeholder)).toEqual([])
    expect(LEGAL_IS_PLACEHOLDER).toBe(false)
  })

  it('has profile links, and a smile study that is verified or off', () => {
    expect(SOCIALS.filter((social) => social.url === null)).toEqual([])
    expect(SMILE_STUDY.status).not.toBe('demo')
  })
})
