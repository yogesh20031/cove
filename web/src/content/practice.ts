import type { DayId } from '@/lib/booking/types'

/** 0 is Sunday, as in Date#getDay. */
export type Weekday = 0 | 1 | 2 | 3 | 4 | 5 | 6

export type OpeningHours = { days: readonly Weekday[]; label: string } & (
  { open: string; close: string } | { open: null; close: null }
)

const HOURS: readonly OpeningHours[] = [
  { days: [1, 2, 3, 4], label: 'Mon – Thu', open: '08:00', close: '19:00' },
  { days: [5], label: 'Friday', open: '08:00', close: '17:00' },
  { days: [6], label: 'Saturday', open: '09:00', close: '14:00' },
  { days: [0], label: 'Sunday', open: null, close: null },
]

// Public holidays and leave, supplied by the practice.
// TODO: these are the NSW public holidays of the 2026–27 summer as a stand-in; the practice confirms them
// and adds the rest of the year and any leave.
// Typed separately: inside the `as const` object the list would become a tuple of literals.
const CLOSURES: readonly DayId[] = ['2026-12-25', '2026-12-26', '2026-12-28', '2027-01-01', '2027-01-26']

export const PRACTICE = {
  name: 'Bharosa Dental Care',
  shortName: 'Bharosa',
  tagline: 'A private dental studio by the water in Bondi Beach.',
  phone: { display: '02 9000 0000', href: 'tel:+61290000000' },
  whatsapp: 'https://wa.me/61400000000',
  email: 'hello@example.com',
  address: { line1: 'Level 1, 12 Notts Avenue', suburb: 'Bondi Beach', state: 'NSW', postcode: '2026' },
  mapsUrl: 'https://maps.google.com/?q=Notts+Avenue+Bondi+Beach+NSW',
  hours: HOURS,
  closures: CLOSURES,
  nmc: '00000', // Nepal Medical Council number, placeholder
  placeholder: true,
} as const

/** Treatment above this amount can be paid over time. */
export const PAYMENT_TERMS = { from: 15000, months: 12 } as const

export const CONSULTATION = { fee: 2500, minutes: 45, creditMonths: 6 } as const
