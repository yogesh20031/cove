import { money } from './format'
import { PAYMENT_TERMS, PRACTICE } from './practice'
import { consultationFaqAnswer, emergencyFaqAnswer } from './wording'

export type FaqGroup = 'fees' | 'visit' | 'treatments' | 'emergencies' | 'children'
export type Faq = { id: string; question: string; answer: string; group: FaqGroup; featured?: boolean }

export const FAQ_GROUPS: readonly { id: FaqGroup; title: string }[] = [
  { id: 'fees', title: 'Fees & health funds' },
  { id: 'visit', title: 'Your visit' },
  { id: 'treatments', title: 'Treatments' },
  { id: 'emergencies', title: 'Emergencies' },
  { id: 'children', title: 'Children' },
]

export const FAQS: readonly Faq[] = [
  {
    id: 'consultation-credit',
    group: 'fees',
    featured: true,
    question: 'Does the consultation fee come off my treatment?',
    answer: consultationFaqAnswer(),
  },
  {
    id: 'health-fund',
    group: 'fees',
    featured: true,
    question: 'Can I claim on my health fund?',
    answer:
      'We claim on the spot with HICAPS, so you only pay the gap. How much you get back depends on your extras cover; your written plan lists the item numbers so you can check with your fund first.',
  },
  {
    id: 'nervous',
    group: 'visit',
    featured: true,
    question: 'I’m nervous about the dentist. What can you do?',
    answer:
      'Tell us when you book and Dr Shrestha will plan a slower first visit. We agree on a stop signal before we start, you can wear noise-cancelling headphones, and sedation options are available for longer treatment.',
  },
  {
    id: 'payment-plans',
    group: 'fees',
    featured: true,
    question: 'Do you offer payment plans?',
    answer: `Yes. Treatment over ${money(PAYMENT_TERMS.from)} can be spread over up to ${PAYMENT_TERMS.months} months, interest-free. We’ll go through it with you before anything is booked.`,
  },
  {
    id: 'emergency',
    group: 'emergencies',
    featured: true,
    question: 'What if I have a dental emergency?',
    answer: emergencyFaqAnswer(),
  },
  {
    id: 'parking',
    group: 'visit',
    question: 'Is there parking?',
    answer:
      'There are two reserved spaces in the building’s car park; ask when you book. The 333 bus stops outside.',
  },
  {
    id: 'children',
    group: 'children',
    question: 'Do you see children?',
    answer:
      'Yes, for check-ups, cleans and fillings. Ask us whether your child is eligible for the Child Dental Benefits Schedule.',
  },
  {
    id: 'which-treatment',
    group: 'treatments',
    question: 'How do I know which treatment suits me?',
    answer: `Start with a consultation. Dr Shrestha looks at your teeth and bite, takes a 3D scan and talks through the options before anything is decided. You can also call us on ${PRACTICE.phone.display}.`,
  },
]
