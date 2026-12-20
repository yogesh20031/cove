import type { Dispatch, RefObject } from 'react'
import { flushSync } from 'react-dom'
import {
  firstIncompleteStep,
  isStepDone,
  type BookingAction,
  type BookingState,
  type Step,
} from '@/lib/booking/reducer'
import { FIELD_MESSAGES } from '@/lib/booking/schema'
import type { BookingField, BookingOptions, FieldErrors } from '@/lib/booking/types'
import { useReducedMotion } from './useReducedMotion'

// Top to bottom, so focus lands on the first problem on the page.
const FIELD_ORDER: readonly BookingField[] = ['visit', 'slot', 'name', 'phone', 'email', 'note', 'consent']
const stepOf = (field: BookingField): Step => (field === 'visit' ? 1 : field === 'slot' ? 2 : 3)

type StepNavigation = {
  form: RefObject<HTMLFormElement | null>
  state: BookingState
  dispatch: Dispatch<BookingAction>
  mode: BookingOptions['mode']
}

// Opening steps, and taking the patient to whatever still needs an answer.
export function useStepNavigation({ form, state, dispatch, mode }: StepNavigation) {
  const behavior = useReducedMotion() ? 'auto' : 'smooth'

  function focusField(field: BookingField) {
    // For the calendar, the next unanswered control: a time once a day is chosen, otherwise a day.
    const calendar = !state.dayId ? 'day-option' : mode === 'live' ? 'time-option' : 'window-option'
    const selector = field === 'slot' ? `[name="${calendar}"]:not(:disabled)` : `[data-field="${field}"]`
    const target = form.current?.querySelector<HTMLElement>(selector)
    target?.focus({ preventScroll: true })
    target?.scrollIntoView({ block: 'center', behavior })
  }

  function openStep(step: Step) {
    // Flushed, so the step is no longer inert by the time it takes focus.
    flushSync(() => dispatch({ type: 'openStep', step }))
    const section = form.current?.querySelector(`[data-step="${step}"]`)
    section?.scrollIntoView({ block: 'start', behavior })
    section
      ?.querySelector<HTMLElement>('[data-step-body] input:not(:disabled)')
      ?.focus({ preventScroll: true })
  }

  function showErrors(errors: FieldErrors) {
    const first = FIELD_ORDER.find((field) => errors[field])
    if (!first) return
    flushSync(() => {
      dispatch({ type: 'setErrors', errors })
      dispatch({ type: 'openStep', step: stepOf(first) })
    })
    focusField(first)
  }

  function continueFrom(step: 1 | 2) {
    const field = step === 1 ? 'visit' : 'slot'
    if (!isStepDone(state, step)) return showErrors({ ...state.errors, [field]: FIELD_MESSAGES[field] })
    openStep(firstIncompleteStep(state, step === 1 ? 2 : 3))
  }

  return { openStep, showErrors, continueFrom }
}
