import { PRACTICE } from './practice'

export type TimelineEntry = { year: string; what: string; where: string; founding?: boolean }

export const DENTIST = {
  name: 'Dr Prerana Shrestha',
  role: 'Cosmetic and restorative dentistry, Kathmandu and Dharan',
  since: 'Since 2017',
  position: 'Principal dentist',
  quote: 'The best dentistry is the kind nobody notices. I want people to see you, not your teeth.',
  bio: 'Prerana founded Bharosa in 2017 after seven years in practice. She sees every new patient herself and plans each case from start to finish, so you deal with one dentist the whole way through.',
  approach: [
    'Every plan starts with a conversation about what you would like to change, followed by a 3D scan and a check of your oral health.',
    'You leave with a written plan that sets out your options, timings and fees. There is no pressure to decide on the day.',
  ],
  memberships: 'Nepal Dental Association',
  // Dentists in Nepal are registered with the Nepal Medical Council, which publishes a public search.
  registration: `Dental surgeon, NMC No. ${PRACTICE.nmc}`,
  qualifications: 'BDS (Kathmandu University), MDS Prosthodontics (BPKIHS, Dharan)',
  registerUrl: 'https://nmc.org.np/search-registered-doctor/',
  placeholder: true,
} as const

export const TIMELINE: readonly TimelineEntry[] = [
  { year: '2010', what: 'BDS', where: 'Kathmandu University School of Medical Sciences, Dhulikhel' },
  { year: '2011', what: 'General & restorative practice', where: 'Kathmandu' },
  { year: '2015', what: 'MDS, Prosthodontics', where: 'B.P. Koirala Institute of Health Sciences, Dharan' },
  { year: '2017', what: 'Founded Bharosa Dental Care', where: 'Bondi Beach', founding: true },
  { year: '2019', what: 'Advanced aesthetic dentistry', where: 'Kois Center, Seattle' },
]
