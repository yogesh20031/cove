// Every sentence on the booking page, from prototype/book.html and book.js.
import { PRACTICE } from './practice'
import { consultationFee } from './wording'

export const BOOKING_COPY = {
  title: 'Book an appointment',
  ledeLive: `A ${consultationFee()} consultation with Dr Prerana Shrestha, or a check-up for you or your child. Choose a time and we’ll text to confirm within the hour, during opening hours.`,
  ledeRequest:
    'Choose a day that suits you and we’ll text to confirm a time within the hour, during opening hours.',
  noScript: `Booking online needs JavaScript. Call ${PRACTICE.phone.display} or message us on WhatsApp and we’ll book you in.`,
  notes: ['Free to change or cancel up to 24 hours before', 'HICAPS on the day, so you only pay the gap'],
  collection:
    'We use these details only to arrange your visit. They’re sent to the Bharosa team by email and aren’t stored on this website.',
  noteHint: 'Please don’t include medical details here. We’ll ask for those privately at your visit.',
  taken: 'That time was just taken. Please choose another.',
  blocked: `We couldn’t check this request. Please try again, or call ${PRACTICE.phone.display}.`,
  failed: `We couldn’t send your request. Please call ${PRACTICE.phone.display} and we’ll book you in. Your details are still here.`,
  next: [
    { when: 'Within the hour', what: 'We text you to confirm the time.' },
    { when: 'The day before', what: 'A reminder, plus a short health form to fill in privately.' },
    { when: 'On the day', what: 'Arrive five minutes early. Parking is on Level B1; ask us for the code.' },
  ],
} as const
