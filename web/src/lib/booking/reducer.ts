import type { BookingOptions, ClockTime, DayId, FieldErrors, TimeWindow, VisitId } from './types'
import { isVisitId } from './visits'

export type Step = 1 | 2 | 3
export const DAYS_PER_PAGE = 7

export type BookingDetails = {
  name: string
  phone: string
  email: string
  firstVisit: 'yes' | 'no'
  nervous: boolean
  note: string
  consent: boolean
}
export type DetailField = keyof BookingDetails
export type DetailChange = { [F in DetailField]: { field: F; value: BookingDetails[F] } }[DetailField]

export type BookingState = {
  visitId: VisitId | null
  dayId: DayId | null
  /** Live mode. */
  time: ClockTime | null
  /** Request mode. */
  window: TimeWindow | null
  openStep: Step
  weekPage: number
  /** Which way the last week change travelled, so the days slide in from that side. */
  weekDirection: -1 | 1
  details: BookingDetails
  errors: FieldErrors
}

export type BookingAction =
  | { type: 'chooseVisit'; visitId: VisitId }
  | { type: 'chooseDay'; dayId: DayId }
  | { type: 'chooseTime'; time: ClockTime }
  | { type: 'chooseWindow'; window: TimeWindow }
  | { type: 'openStep'; step: Step }
  | { type: 'pageWeek'; delta: -1 | 1 }
  | ({ type: 'setDetail' } & DetailChange)
  | { type: 'setErrors'; errors: FieldErrors }
  | { type: 'reset'; state: BookingState }
  | { type: 'arrive'; state: BookingState }

const EMPTY_DETAILS: BookingDetails = {
  name: '',
  phone: '',
  email: '',
  firstVisit: 'yes',
  nervous: false,
  note: '',
  consent: false,
}

const without = (errors: FieldErrors, field: string): FieldErrors =>
  Object.fromEntries(Object.entries(errors).filter(([key]) => key !== field))

export function bookingReducer(state: BookingState, action: BookingAction): BookingState {
  switch (action.type) {
    case 'chooseVisit':
      return { ...state, visitId: action.visitId, errors: without(state.errors, 'visit') }
    case 'chooseDay':
      return { ...state, dayId: action.dayId, time: null, window: null }
    case 'chooseTime':
      return { ...state, time: action.time, errors: without(state.errors, 'slot') }
    case 'chooseWindow':
      return { ...state, window: action.window, errors: without(state.errors, 'slot') }
    case 'openStep':
      return { ...state, openStep: action.step }
    case 'pageWeek':
      return { ...state, weekPage: Math.max(0, state.weekPage + action.delta), weekDirection: action.delta }
    case 'setDetail':
      return {
        ...state,
        details: { ...state.details, [action.field]: action.value },
        errors: without(state.errors, action.field),
      }
    case 'setErrors':
      return { ...state, errors: action.errors }
    case 'reset':
      return action.state
    // A link back into a form already under way: what the link chose wins, and everything typed stays.
    case 'arrive': {
      const { visitId, dayId, time, weekPage, openStep } = action.state
      return {
        ...state,
        // 'unsure' only stands in for someone who hasn't said, so it never replaces a choice.
        visitId: visitId === 'unsure' ? (state.visitId ?? visitId) : visitId,
        ...(dayId ? { dayId, time, window: null, weekPage } : {}),
        openStep,
        errors: {},
      }
    }
  }
}

export const isStepDone = (state: BookingState, step: Step) => {
  if (step === 1) return state.visitId !== null
  if (step === 2) return state.dayId !== null && (state.time !== null || state.window !== null)
  return false
}

export function firstIncompleteStep(state: BookingState, from: Step = 1): Step {
  if (from <= 1 && !isStepDone(state, 1)) return 1
  if (from <= 2 && !isStepDone(state, 2)) return 2
  return 3
}

export type SearchParams = Readonly<Record<string, string | string[] | undefined>>

// ?visit=, ?day=&time= and ?step=time prefill the form. Anything invalid or taken is ignored.
export function initialState(options: BookingOptions, params: SearchParams = {}): BookingState {
  const visit = params.visit
  const state: BookingState = {
    visitId: isVisitId(visit) ? visit : null,
    dayId: null,
    time: null,
    window: null,
    openStep: 1,
    weekPage: 0,
    weekDirection: 1,
    details: EMPTY_DETAILS,
    errors: {},
  }

  if (options.mode === 'live') {
    const index = options.days.findIndex((day) => day.dayId === params.day)
    const day = options.days[index]
    const slot = day?.slots.find(({ time, available }) => available && time === params.time)
    if (day && slot) {
      state.dayId = day.dayId
      state.time = slot.time
      state.weekPage = Math.floor(index / DAYS_PER_PAGE)
      // Arriving from a slot, the treatment is still unknown.
      state.visitId ??= 'unsure'
    }
  }

  if (params.step === 'time') {
    state.visitId ??= 'unsure'
    return { ...state, openStep: 2 }
  }
  return { ...state, openStep: firstIncompleteStep(state) }
}
