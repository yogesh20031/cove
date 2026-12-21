import { money } from './format'
import { CONSULTATION, PRACTICE } from './practice'

// The UI review found the same fact worded four ways. These are the only places it is written;
// content.test.ts fails if "same day" or "within six months" appears anywhere else.
const creditTerm = 'if you go ahead within six months'

export const consultationFee = () => money(CONSULTATION.fee)

export const creditCondition = () => `Comes off your first treatment ${creditTerm}`

export const consultationCredit = () =>
  `The full ${consultationFee()} comes off your first treatment ${creditTerm}.`

export const consultationNoteTail = () =>
  `for ${CONSULTATION.minutes} minutes with Dr Shrestha, including a 3D smile scan. It comes off your first treatment ${creditTerm}.`

export const consultationNote = () => `${consultationFee()} ${consultationNoteTail()}`

export const consultationFaqAnswer = () =>
  `Yes. The ${consultationFee()} consultation includes a 3D scan and a written plan, and the full amount comes off your first treatment ${creditTerm}.`

export const visitLede = () =>
  `Forty-five minutes with Dr Shrestha, a 3D scan of your smile, and a written plan you can take away. ${consultationFee()}, and it comes off your first treatment ${creditTerm}.`

export const emergencyPromise = () => "Call before 10am and we'll do our best to see you the same day."

export const emergencyShort = () => 'Call before 10am to be seen the same day where we can'

export const emergencyAmenity = () => 'Emergency appointments, the same day where we can'

export const emergencyFaqAnswer = () =>
  `Call us before 10am on ${PRACTICE.phone.display} and we'll do our best to see you the same day. Outside hours, our voicemail gives the after-hours number.`

export const riskStatement =
  'Any treatment carries risks, and results differ from person to person. We recommend a second opinion before going ahead with cosmetic treatment.'
