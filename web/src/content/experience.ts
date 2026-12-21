import { emergencyAmenity, emergencyShort } from './wording'

export const FACTS = [
  { icon: 'phone', title: 'Emergency appointments', text: emergencyShort() },
  { icon: 'clock', title: 'Open until 7pm', text: 'Monday to Thursday' },
  { icon: 'card', title: 'HICAPS on the spot', text: 'Pay only the gap' },
  { icon: 'pin', title: 'By the ocean pool', text: 'Two minutes from Icebergs' },
] as const

export const EXPERIENCE_INTRO =
  'A small studio with two private suites, so there’s no waiting room crowd and no rushing. Here’s how it works.'

export const JOURNEY = [
  {
    name: 'Consultation',
    text: 'We talk about what you’d like to change, take a 3D scan and photos, and check your oral health. No pressure to decide anything on the day.',
  },
  {
    name: 'Personalised plan',
    text: 'You get a written plan with your options, timings and fees, and for cosmetic work, a digital preview of the planned result.',
  },
  {
    name: 'Treatment & aftercare',
    text: 'Treatment in a private suite, then a check-in two weeks later and reviews for as long as you’re with us.',
  },
] as const

export const AMENITIES = [
  'Private treatment suites',
  'Noise-cancelling headphones and ceiling screens',
  'Sedation options for nervous patients',
  '3D scanning, no impression trays',
  emergencyAmenity(),
] as const

export const NERVOUS = {
  title: 'If you feel nervous',
  text: 'Tell us when you book and Dr Shrestha will plan a slower first visit. We agree on a stop signal before we start, you can wear noise-cancelling headphones, and sedation options are available for longer treatment.',
} as const
