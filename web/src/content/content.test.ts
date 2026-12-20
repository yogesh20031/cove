import { readdirSync, readFileSync } from 'node:fs'
import { join } from 'node:path'
import { describe, expect, it } from 'vitest'
import { VISITS } from '@/lib/booking/visits'
import { FAQS } from './faqs'
import { TREATMENTS } from './treatments'
import { consultationFee } from './wording'

const directory = join(process.cwd(), 'src/content')
const sources = readdirSync(directory)
  .filter((name) => name.endsWith('.ts') && !name.endsWith('.test.ts'))
  .map((name) => ({ name, text: readFileSync(join(directory, name), 'utf8') }))

// Ahpra advertising rules: no claims of being painless, superior or certain.
const BANNED = [
  'painless',
  'pain-free',
  'best',
  'guarantee',
  '100%',
  'perfect',
  'specialist',
  'expert',
  'world-class',
  'miracle',
  'risk-free',
  'no risk',
]

// Neither ranks the practice: one describes effort, the other is the dentist's view of dentistry in general.
const ALLOWED = ['do our best', 'The best dentistry is the kind nobody notices']

describe('content', () => {
  it.each(sources)('$name uses no banned claims', ({ text }) => {
    const copy = ALLOWED.reduce((rest, phrase) => rest.replaceAll(phrase, ''), text).toLowerCase()
    expect(BANNED.filter((word) => copy.includes(word))).toEqual([])
  })

  it.each(sources.filter(({ name }) => name !== 'wording.ts'))(
    '$name leaves guarded wording to wording.ts',
    ({ text }) => {
      expect(text).not.toMatch(/same day|within six months/i)
    },
  )

  it('has unique treatments with related links that resolve', () => {
    const slugs = TREATMENTS.map((treatment) => treatment.slug)
    expect(new Set(slugs).size).toBe(slugs.length)
    for (const treatment of TREATMENTS) {
      expect(treatment.related.every((slug) => slugs.includes(slug) && slug !== treatment.slug)).toBe(true)
    }
  })

  it('has unique questions, five of them featured', () => {
    const ids = FAQS.map((faq) => faq.id)
    expect(new Set(ids).size).toBe(ids.length)
    expect(FAQS.filter((faq) => faq.featured)).toHaveLength(5)
  })

  it('charges the consultation fee for every consultation visit', () => {
    for (const visit of VISITS.filter((visit) => visit.group === 'consult')) {
      expect(visit.feeLabel).toBe(consultationFee())
    }
  })
})
