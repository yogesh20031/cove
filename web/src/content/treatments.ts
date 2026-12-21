import type { SignatureVisitId } from '@/lib/booking/types'
import { money } from './format'
import { PHOTOS, type Photo } from './images'

export type TreatmentSlug = 'porcelain-veneers' | 'dental-implants' | 'invisalign' | 'teeth-whitening'

export type TreatmentStep = { name: string; text: string }
export type TreatmentFaq = { id: string; question: string; answer: string }

export type Treatment = {
  id: SignatureVisitId
  slug: TreatmentSlug
  name: string
  /** For "Book a … consultation" and "About …". */
  shortName: string
  priceName: string
  summary: string
  description: string
  fee: { from: number; unit: string; priceUnit?: string; includes: string }
  time: string
  photo: Photo
  /** Where the photo's subject sits when it is cropped. */
  focus: 'centre' | 'lower-right'
  suitability: readonly string[]
  steps: readonly TreatmentStep[]
  risks: string
  alternatives: string
  faqs: readonly TreatmentFaq[]
  related: readonly TreatmentSlug[]
  // Fees, times and all clinical copy wait for Dr Shrestha's approval.
  placeholder: boolean
}

const suits = (what: string) => `Dr Shrestha will explain whether ${what} at the consultation.`

export const TREATMENTS: readonly Treatment[] = [
  {
    id: 'veneers',
    slug: 'porcelain-veneers',
    name: 'Porcelain veneers',
    shortName: 'veneers',
    priceName: 'Porcelain veneers',
    summary: 'Thin porcelain shells, designed from a 3D scan and tried on before they are made.',
    description:
      'Thin porcelain shells designed digitally from a 3D scan. You wear a trial smile before anything is made, so the shape is agreed together.',
    fee: {
      from: 19000,
      unit: 'per tooth',
      priceUnit: 'per tooth',
      includes: 'Designed from a 3D scan, with a trial smile first',
    },
    time: '2 visits over 3 weeks',
    photo: PHOTOS.veneers,
    focus: 'centre',
    suitability: [
      'You would like to change the shape, size or colour of your front teeth.',
      'Your teeth and gums are healthy, or can be treated first.',
      suits('veneers suit your teeth and bite'),
    ],
    steps: [
      {
        name: 'Consultation and scan',
        text: 'We talk about what you would like to change, take a 3D scan and photos, and check your oral health.',
      },
      {
        name: 'Design and trial smile',
        text: 'The shape is designed from your scan, and you wear a trial smile before anything is made.',
      },
      { name: 'Fitting', text: 'Your veneers are fitted once you are happy with the shape.' },
      { name: 'Review', text: 'A check-in two weeks later, then reviews for as long as you are with us.' },
    ],
    risks:
      'Dr Shrestha will go through the risks of veneers, including what happens to the tooth underneath, before you decide.',
    alternatives:
      'Whitening, bonding or orthodontic treatment may suit you instead. We will talk through each that applies.',
    faqs: [
      {
        id: 'veneers-preview',
        question: 'Can I see the shape before it is made?',
        answer: 'Yes. You wear a trial smile first, so the shape is agreed together before anything is made.',
      },
    ],
    related: ['teeth-whitening', 'invisalign'],
    placeholder: true,
  },
  {
    id: 'implants',
    slug: 'dental-implants',
    name: 'Dental implants',
    shortName: 'implant',
    priceName: 'Dental implants',
    summary: 'A titanium root and a matched crown, to replace one tooth or several.',
    description:
      'A titanium root and a crown matched to your own teeth, to replace one tooth or several. Each implant is planned in 3D before the day of surgery.',
    fee: {
      from: 55000,
      unit: 'per implant',
      priceUnit: 'per implant',
      includes: 'Implant, abutment and crown',
    },
    time: '3 to 6 months, including healing',
    photo: PHOTOS.implants,
    focus: 'lower-right',
    suitability: [
      'You are missing one or more teeth.',
      'There is enough healthy bone, or it can be built up first.',
      suits('implants suit your health and medical history'),
    ],
    steps: [
      {
        name: 'Consultation and 3D planning',
        text: 'We check your oral health and medical history, then plan the implant position from a 3D scan.',
      },
      { name: 'Placing the implant', text: 'The titanium root is placed at a planned surgical visit.' },
      { name: 'Healing', text: 'The bone heals around the implant before the crown goes on.' },
      {
        name: 'Your crown',
        text: 'A crown matched to your own teeth is fitted, followed by regular reviews.',
      },
    ],
    risks:
      'Implant placement is surgery. Dr Shrestha will go through its risks and your healing plan before you decide.',
    alternatives:
      'A bridge or a denture may also replace missing teeth. We will talk through each that applies.',
    faqs: [
      {
        id: 'implants-time',
        question: 'How long does the whole treatment take?',
        answer: 'Usually 3 to 6 months, including healing. Your written plan sets out each visit.',
      },
    ],
    related: ['porcelain-veneers', 'invisalign'],
    placeholder: true,
  },
  {
    id: 'invisalign',
    slug: 'invisalign',
    name: 'Invisalign',
    shortName: 'Invisalign',
    priceName: 'Invisalign',
    summary: 'Clear, removable aligners that move your teeth a little at a time.',
    description:
      'Clear, removable aligners that move your teeth a little at a time. You see a simulation of the planned movement before you start.',
    fee: {
      from: 69000,
      unit: 'for full treatment',
      priceUnit: 'full treatment',
      includes: 'All aligners, check-ins and retainers',
    },
    time: 'Usually 6 to 18 months',
    photo: PHOTOS.invisalign,
    focus: 'centre',
    suitability: [
      'You would like to straighten crowded or spaced teeth.',
      'You can wear the aligners for most of the day.',
      suits('aligners suit your teeth and bite'),
    ],
    steps: [
      {
        name: 'Consultation and scan',
        text: 'A 3D scan and photos, and a check of your teeth and gums. No impression trays.',
      },
      { name: 'Your simulation', text: 'You see the planned movement before you start.' },
      {
        name: 'Aligners and check-ins',
        text: 'You change aligners as planned, and we check progress along the way.',
      },
      { name: 'Retainers', text: 'Retainers hold your teeth in their new position after treatment.' },
    ],
    risks:
      'Dr Shrestha will go through the risks of moving teeth, and the need for retainers, before you decide.',
    alternatives:
      'Braces, or leaving your teeth as they are, are also options. We will talk through each that applies.',
    faqs: [
      {
        id: 'invisalign-preview',
        question: 'Can I see the planned result first?',
        answer:
          'You see a simulation of the planned movement before you start. It is a plan, not a promise of the final result.',
      },
    ],
    related: ['teeth-whitening', 'porcelain-veneers'],
    placeholder: true,
  },
  {
    id: 'whitening',
    slug: 'teeth-whitening',
    name: 'Teeth whitening',
    shortName: 'whitening',
    priceName: 'Professional whitening',
    summary: 'In the chair, or at home with trays made for your teeth.',
    description:
      'In the chair in about 90 minutes, or at home with trays made for your teeth. We check your gums and existing fillings first.',
    fee: { from: 7500, unit: 'in the chair', includes: 'In the chair, or custom trays at home' },
    time: '90 minutes, or 2 weeks at home',
    photo: PHOTOS.whitening,
    focus: 'centre',
    suitability: [
      'You would like to lift staining on your natural teeth.',
      'Your gums and existing fillings have been checked.',
      'Crowns, veneers and fillings do not change colour with whitening.',
    ],
    steps: [
      { name: 'Check first', text: 'We check your gums and existing fillings before any whitening.' },
      {
        name: 'Whitening',
        text: 'About 90 minutes in the chair, or two weeks at home with trays made for your teeth.',
      },
      { name: 'Aftercare', text: 'We explain what to avoid afterwards and how to look after the colour.' },
    ],
    risks:
      'Teeth and gums can feel sensitive during whitening. Dr Shrestha will go through the risks before you decide.',
    alternatives: 'A professional clean alone may lift surface stains. We will talk through what suits you.',
    faqs: [
      {
        id: 'whitening-fillings',
        question: 'Will whitening change my fillings or crowns?',
        answer: 'No. Only natural tooth colour changes, so we check your fillings and crowns first.',
      },
    ],
    related: ['porcelain-veneers', 'invisalign'],
    placeholder: true,
  },
]

export const feeFrom = (treatment: Treatment) => `From ${money(treatment.fee.from)}`

export const getTreatment = (slug: string) => TREATMENTS.find((treatment) => treatment.slug === slug)
