import type { VisitId } from '@/lib/booking/types'
import { money } from './format'

export type CareSection = {
  id: 'check-ups' | 'children' | 'fillings'
  title: string
  summary: string
  facts: readonly { label: string; value: string }[]
  book?: { visit: VisitId; label: string }
  placeholder: boolean
}

export const CARE_INTRO =
  'Check-ups, cleans, children’s visits and repairs, at your pace and with clear fees.'

export const CARE_SECTIONS: readonly CareSection[] = [
  {
    id: 'check-ups',
    title: 'Check-up, scale & clean',
    summary: 'An exam, X-rays if they are due, and a gentle hygiene clean.',
    facts: [
      { label: 'Fee', value: `from ${money(2400)}` },
      { label: 'Time', value: 'About 60 minutes' },
      { label: 'Health funds', value: 'HICAPS on the day, so you only pay the gap' },
    ],
    book: { visit: 'checkup', label: 'Book a check-up' },
    placeholder: true,
  },
  {
    id: 'children',
    title: 'Children’s check-up',
    summary: 'For children and teens, with a parent or carer. A calm first visit, with time for questions.',
    facts: [
      { label: 'Fee', value: `from ${money(1200)}` },
      { label: 'Time', value: 'About 30 minutes' },
      { label: 'Rebates', value: 'Ask us about the Child Dental Benefits Schedule' },
    ],
    book: { visit: 'child', label: 'Book a children’s check-up' },
    placeholder: true,
  },
  {
    id: 'fillings',
    title: 'Fillings and repairs',
    summary:
      'A chipped tooth, a lost filling or anything else: call us and we will find the right appointment.',
    facts: [
      { label: 'Fee', value: 'Confirmed in writing before treatment' },
      { label: 'Booking', value: 'By phone' },
    ],
    placeholder: true,
  },
]
