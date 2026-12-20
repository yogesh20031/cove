import { money } from './format'
import { CONSULTATION, PRACTICE } from './practice'
import { TREATMENTS, type TreatmentSlug } from './treatments'
import { emergencyPromise } from './wording'

export type SeoEntry = { title: string; description: string }

const where = PRACTICE.address.suburb
const fee = (slug: TreatmentSlug) => money(TREATMENTS.find((t) => t.slug === slug)?.fee.from ?? 0)

export const SEO = {
  home: {
    title: `Cove Dental · Private dental studio in ${where}`,
    description:
      'Cosmetic and general dentistry by the water in Bondi with Dr Amara Okafor. Veneers, implants, Invisalign, whitening and gentle everyday care.',
  },
  treatments: {
    title: 'Treatments',
    description: `Veneers, implants, Invisalign, whitening, check-ups and children’s dentistry at Cove Dental, ${where}, with fees shown upfront.`,
  },
  everydayCare: {
    title: 'Check-ups and everyday care',
    description: `Check-ups, cleans and children’s dentistry in ${where}. Check-up, scale and clean from ${money(240)}.`,
  },
  emergency: {
    title: 'Dental emergency',
    description: `In pain? Call Cove Dental, ${where}. ${emergencyPromise()}`,
  },
  dentist: {
    title: 'Dr Amara Okafor, dentist',
    description: `Meet Dr Amara Okafor, the dentist who founded Cove Dental in ${where}. Training, memberships and registration.`,
  },
  experience: {
    title: 'Your first visit',
    description:
      'How a first visit to Cove Dental works, from consultation to aftercare, and what we do if you feel nervous.',
  },
  fees: {
    title: 'Fees and health funds',
    description: `Clear fees at Cove Dental, ${where}. ${money(CONSULTATION.fee)} consultation with a 3D scan, health fund claims on the spot, and payment plans.`,
  },
  questions: {
    title: 'Questions',
    description: `Answers about fees, health funds, nerves, emergencies, parking and children at Cove Dental, ${where}.`,
  },
  visit: {
    title: 'Visit us',
    description: `${PRACTICE.address.line1}, ${where}. Opening hours, parking, transport and how to reach us.`,
  },
  book: {
    title: 'Book a visit',
    description: `Book a consultation or a check-up at Cove Dental, ${where}. Choose a time online and we’ll confirm by text.`,
  },
  privacy: {
    title: 'Privacy policy',
    description: 'How Cove Dental looks after your personal and health information.',
  },
  accessibility: {
    title: 'Accessibility',
    description: 'Our accessibility commitment, and how to book another way.',
  },
} satisfies Record<string, SeoEntry>

export const TREATMENT_SEO: Readonly<Record<TreatmentSlug, SeoEntry>> = {
  'porcelain-veneers': {
    title: 'Porcelain veneers',
    description: `Porcelain veneers in ${where}, designed from a 3D scan with a trial smile first. From ${fee('porcelain-veneers')} per tooth.`,
  },
  'dental-implants': {
    title: 'Dental implants',
    description: `Dental implants in ${where}: implant, abutment and crown. From ${fee('dental-implants')} per implant.`,
  },
  invisalign: {
    title: 'Invisalign',
    description: `Invisalign clear aligners in ${where}, including aligners, check-ins and retainers. From ${fee('invisalign')}.`,
  },
  'teeth-whitening': {
    title: 'Teeth whitening',
    description: `Professional teeth whitening in ${where}, in the chair or at home. From ${fee('teeth-whitening')}.`,
  },
}
