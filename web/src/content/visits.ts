import type { Visit, VisitId } from '@/lib/booking/types'
import { money } from './format'
import { CONSULTATION } from './practice'
import { consultationFee, creditCondition } from './wording'

// Treatment questions start with the consultation; everyday care is booked directly, with its own fee.
const consult = () => ({
  group: 'consult' as const,
  minutes: CONSULTATION.minutes,
  feeLabel: consultationFee(),
  feeNote: creditCondition(),
})

export const VISIT_BY_ID: Readonly<Record<VisitId, Visit>> = {
  veneers: {
    id: 'veneers',
    name: 'Porcelain veneers',
    line: 'Reshape and refine the front teeth.',
    ...consult(),
  },
  implants: {
    id: 'implants',
    name: 'Dental implants',
    line: 'Replace one or more missing teeth.',
    ...consult(),
  },
  invisalign: {
    id: 'invisalign',
    name: 'Invisalign',
    line: 'Straighten teeth with clear aligners.',
    ...consult(),
  },
  whitening: {
    id: 'whitening',
    name: 'Teeth whitening',
    line: 'Lift stains safely, in the chair or at home.',
    ...consult(),
  },
  unsure: {
    id: 'unsure',
    name: 'Not sure yet',
    line: 'Talk it through with Dr Shrestha first.',
    ...consult(),
  },
  checkup: {
    id: 'checkup',
    group: 'care',
    name: 'Check-up & clean',
    line: 'Exam, X-rays if due, and a gentle hygiene clean.',
    minutes: 60,
    feeLabel: `from ${money(2400)}`,
    feeNote: 'HICAPS on the day, so you only pay the gap',
  },
  child: {
    id: 'child',
    group: 'care',
    name: 'Children’s check-up',
    line: 'For children and teens, with a parent or carer.',
    minutes: 30,
    feeLabel: `from ${money(1200)}`,
    feeNote: 'Ask us about the Child Dental Benefits Schedule',
  },
}
