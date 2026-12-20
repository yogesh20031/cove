import type { StaticImageData } from 'next/image'
import { PHOTOS } from './images'
import { riskStatement } from './wording'

export type CaseFact = { label: string; value: string }

type Comparison = { before: StaticImageData; after: StaticImageData; caseFacts: readonly CaseFact[] }

export type SmileStudyData =
  | { status: 'none' }
  // Stock photo standing in for a patient. Never rendered in production.
  | ({ status: 'demo' } & Comparison)
  | ({ status: 'verified'; consentRecordedOn: string } & Comparison)

export const SMILE_STUDY: SmileStudyData = {
  status: 'demo',
  before: PHOTOS.smileStudy.src,
  after: PHOTOS.smileStudy.src,
  caseFacts: [
    { label: 'Treatment', value: '6 porcelain veneers, upper' },
    { label: 'Visits', value: '3 over 4 weeks' },
    { label: 'Dentist', value: 'Dr Amara Okafor' },
  ],
}

export const SMILE_STUDY_COPY = {
  title: 'A smile study',
  lede: 'Six porcelain veneers, designed from a 3D scan and a trial smile the patient wore before anything was made.',
  demoLabel: 'Illustrative demo',
  demoNote: 'Stock photo, with the “before” edited to illustrate the slider.',
  consentNote: 'Real Cove patient, photos unedited and shared with consent.',
  risk: riskStatement,
} as const
