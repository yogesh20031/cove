import { PRACTICE } from './practice'

export type TimelineEntry = { year: string; what: string; where: string; founding?: boolean }

export const DENTIST = {
  name: 'Dr Amara Okafor',
  role: 'Cosmetic and restorative dentistry, Sydney and London',
  since: 'Since 2017',
  position: 'Principal dentist',
  quote: 'The best dentistry is the kind nobody notices. I want people to see you, not your teeth.',
  bio: 'Amara founded Bharosa in 2017 after a decade in practice. She sees every new patient herself and plans each case from start to finish, so you deal with one dentist the whole way through.',
  approach: [
    'Every plan starts with a conversation about what you would like to change, followed by a 3D scan and a check of your oral health.',
    'You leave with a written plan that sets out your options, timings and fees. There is no pressure to decide on the day.',
  ],
  memberships: 'Australian Dental Association, Australasian Academy of Cosmetic Dentistry',
  registration: `General dentist, AHPRA ${PRACTICE.ahpra}`,
  qualifications: 'BDS (Hons), Grad. Dip. Clinical Dentistry (implants)',
  registerUrl: 'https://www.ahpra.gov.au/Registration/Registers-of-Practitioners.aspx',
  placeholder: true,
} as const

export const TIMELINE: readonly TimelineEntry[] = [
  { year: '2006', what: 'BDS (Hons)', where: 'University of Sydney' },
  { year: '2009', what: 'Cosmetic & restorative practice', where: 'London' },
  { year: '2013', what: 'Grad. Dip. Clinical Dentistry, implants', where: 'University of Melbourne' },
  { year: '2017', what: 'Founded Bharosa Dental Care', where: 'Bondi Beach', founding: true },
  { year: '2019', what: 'Advanced aesthetic dentistry', where: 'Kois Center, Seattle' },
]
