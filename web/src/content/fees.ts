import { money } from './format'
import { PAYMENT_TERMS } from './practice'
import { TREATMENTS } from './treatments'
import { emergencyPromise } from './wording'

export type PriceRow = {
  id: string
  name: string
  note: string
  price: string
  unit?: string
  placeholder: boolean
}
export type PriceGroupData = { id: string; title: string; rows: readonly PriceRow[] }

export const EVERYDAY_PRICES: PriceGroupData = {
  id: 'everyday-care-fees',
  title: 'Everyday care',
  rows: [
    {
      id: 'checkup',
      name: 'Check-up, scale & clean',
      note: 'Exam, X-rays if due, and a gentle hygiene clean',
      price: `from ${money(2400)}`,
      placeholder: true,
    },
    {
      id: 'emergency',
      name: 'Emergency appointment',
      note: emergencyPromise(),
      price: `from ${money(1800)}`,
      placeholder: true,
    },
    {
      id: 'child',
      name: 'Children’s check-up',
      note: 'Ask about the Child Dental Benefits Schedule',
      price: `from ${money(1200)}`,
      placeholder: true,
    },
  ],
}

export const TREATMENT_PRICES: PriceGroupData = {
  id: 'treatment-fees',
  title: 'Signature treatments',
  rows: TREATMENTS.map((treatment) => ({
    id: treatment.id,
    name: treatment.priceName,
    note: treatment.fee.includes,
    price: `from ${money(treatment.fee.from)}`,
    unit: treatment.fee.priceUnit,
    placeholder: treatment.placeholder,
  })),
}

export const FEES_INTRO =
  'Clear fees before anything starts. Your written plan lists every cost and item number, so you can check with your fund first.'

export const FEES_NOTE =
  'Fees are a guide. Your exact fee depends on what your scan and check show, and it’s confirmed in writing before any treatment.'

export const CONSULT_CARD = {
  label: 'Where everyone starts',
  title: 'Consultation & 3D smile scan',
  unit: 'minutes with Dr Shrestha',
  includes: [
    '3D scan and photos of your smile',
    'A full oral health check',
    'A written plan with every cost and item number',
    'Time to ask anything, with no pressure to decide',
  ],
} as const

export const PAYMENT_PLAN = `Spread treatment over ${money(PAYMENT_TERMS.from)} across up to ${PAYMENT_TERMS.months} months, agreed before anything is booked.`

export const PAYING = [
  {
    icon: 'card',
    title: 'Claim on the spot',
    text: 'We claim through HICAPS in the studio, so you only pay the gap on the day.',
  },
  {
    icon: 'funds',
    title: 'All major health funds',
    text: 'Bupa, Medibank, HCF, nib and more. Your plan lists item numbers to check your cover.',
  },
  { icon: 'plan', title: 'Interest-free payment plans', text: PAYMENT_PLAN },
] as const
