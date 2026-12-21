import type { StaticImageData } from 'next/image'
import smileBefore from '@/assets/images/smile-study-before.webp'
import { PHOTOS } from './images'
import { riskStatement } from './wording'

export type CaseFact = { label: string; value: string }

type Comparison = { before: StaticImageData; after: StaticImageData; caseFacts: readonly CaseFact[] }

export type SmileStudyData =
  | { status: 'none' }
  | ({ status: 'demo' } & Comparison)
  | ({ status: 'verified'; consentRecordedOn: string } & Comparison)

export const SMILE_STUDY: SmileStudyData = {
  status: 'demo',
  before: smileBefore,
  after: PHOTOS.smileStudy.src,
  caseFacts: [
    { label: 'Treatment', value: '6 porcelain veneers, upper' },
    { label: 'Visits', value: '3 over 4 weeks' },
    { label: 'Dentist', value: 'Dr Prerana Shrestha' },
  ],
}

export const SMILE_STUDY_COPY = {
  title: 'A smile study',
  lede: 'Six porcelain veneers, designed from a 3D scan and a trial smile the patient wore before anything was made.',
  demoLabel: 'Illustrative demo',
  demoNote: 'AI-generated smile comparison. Drag the divider to explore the differences.',
  consentNote: 'Real Bharosa patient, photos unedited and shared with consent.',
  risk: riskStatement,
} as const
