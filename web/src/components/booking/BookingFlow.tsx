'use client'

import { useRouter } from 'next/navigation'
import {
  startTransition,
  useActionState,
  useLayoutEffect,
  useReducer,
  useRef,
  useState,
  type FormEvent,
} from 'react'
import { flushSync } from 'react-dom'
import { submitBooking } from '@/app/(booking)/book/actions'
import { BOOKING_COPY } from '@/content/booking'
import { useStepNavigation } from '@/hooks/useStepNavigation'
import { bookingReducer, initialState, isStepDone, type BookingState, type Step } from '@/lib/booking/reducer'
import { WINDOWS } from '@/lib/booking/schedule'
import { FIELD_MESSAGES, validateDetails } from '@/lib/booking/schema'
import { formatDayLong, formatDayShort, formatTime } from '@/lib/booking/time'
import type { BookingActionState, BookingOptions } from '@/lib/booking/types'
import { getVisit } from '@/lib/booking/visits'
import { BookingBar } from './BookingBar'
import { BookingStep } from './BookingStep'
import { BookingSummary } from './BookingSummary'
import { Confirmation } from './Confirmation'
import { DetailsStep } from './DetailsStep'
import { TimeStep } from './TimeStep'
import { TurnstileWidget } from './TurnstileWidget'
import { VisitStep } from './VisitStep'

type BookingFlowProps = {
  options: BookingOptions
  initial: BookingState
  formToken: string
  turnstileSiteKey: string
}

const IDLE: BookingActionState = { status: 'idle' }
const BLANK = initialState({ mode: 'live', days: [] })

export function BookingFlow({ options, initial, formToken, turnstileSiteKey }: BookingFlowProps) {
  const router = useRouter()
  const form = useRef<HTMLFormElement>(null)
  const submitted = useRef(false)
  const [state, dispatch] = useReducer(bookingReducer, initial)
  // A bot-check token works once, so each answer from the server gets a fresh widget.
  const [attempt, setAttempt] = useState(0)
  const [detailsSeen, setDetailsSeen] = useState(initial.openStep === 3)
  const { openStep, showErrors, continueFrom } = useStepNavigation({
    form,
    state,
    dispatch,
    mode: options.mode,
  })

  // Next keeps this page's state between visits, so a later link that carries a choice has to be applied to
  // it. The form token is new on every server render, which tells an arrival from a re-render; our own
  // refreshes are not arrivals.
  const [render, setRender] = useState({ token: formToken, refreshing: false })
  if (formToken !== render.token) {
    setRender({ token: formToken, refreshing: false })
    if (!render.refreshing && initial.visitId !== null) dispatch({ type: 'arrive', state: initial })
  }

  function refresh() {
    setRender((current) => ({ ...current, refreshing: true }))
    router.refresh()
  }

  function respond(next: BookingActionState) {
    setAttempt((count) => count + 1)
    if (next.status === 'invalid') showErrors(next.fieldErrors)
    if (next.status === 'unavailable' && state.dayId) {
      // Choosing the day again drops the taken time; the refresh brings the new diary.
      dispatch({ type: 'chooseDay', dayId: state.dayId })
      showErrors({ slot: BOOKING_COPY.taken })
      refresh()
    }
    // The form token may simply be old: fetch a new one so trying again can work.
    if (next.status === 'blocked') refresh()
    if (next.status === 'requested') submitted.current = true
  }

  const [result, send, pending] = useActionState(
    async (previous: BookingActionState, data: FormData | null) => {
      if (!data) return IDLE
      const next = await submitBooking(previous, data)
      respond(next)
      return next
    },
    IDLE,
  )

  if (state.openStep === 3 && !detailsSeen) setDetailsSeen(true)

  // A finished booking must not be waiting when the patient comes back; a half-filled one should be.
  useLayoutEffect(
    () => () => {
      if (!submitted.current) return
      submitted.current = false
      dispatch({ type: 'reset', state: BLANK })
      startTransition(() => send(null))
    },
    [send],
  )

  const visit = getVisit(state.visitId ?? 'unsure')
  const dayLabel = state.dayId ? formatDayLong(state.dayId) : ''
  const timeLabel = state.time ? formatTime(state.time) : state.window ? WINDOWS[state.window].label : ''
  const submitLabel = options.mode === 'live' ? 'Request this time' : 'Send request'
  const problem =
    result.status === 'blocked' || result.status === 'failed' ? BOOKING_COPY[result.status] : undefined
  const alert = pending ? undefined : problem

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    // Sent from a transition rather than the form's `action`, so React doesn't reset the fields afterwards.
    event.preventDefault()
    if (pending) return
    if (!isStepDone(state, 1)) return showErrors({ visit: FIELD_MESSAGES.visit })
    if (!isStepDone(state, 2)) return showErrors({ slot: FIELD_MESSAGES.slot })
    const { nervous, consent, ...details } = state.details
    const errors = validateDetails({
      ...details,
      nervous: nervous ? 'on' : undefined,
      consent: consent ? 'on' : undefined,
    })
    if (Object.keys(errors).length > 0) return showErrors(errors)
    if (state.openStep !== 3) flushSync(() => dispatch({ type: 'openStep', step: 3 }))

    const data = new FormData(event.currentTarget)
    data.set('visit', state.visitId ?? '')
    data.set('dayId', state.dayId ?? '')
    data.set('time', state.time ?? '')
    data.set('window', state.window ?? '')
    data.set('formToken', formToken)
    startTransition(() => send(data))
  }

  if (result.status === 'requested') {
    return <Confirmation confirmation={result.confirmation} phone={state.details.phone.trim()} />
  }

  const stepState = (step: Step) => ({ step, open: state.openStep === step, done: isStepDone(state, step) })

  return (
    <div className="gap-12 mt-[clamp(3rem,6vw,4.5rem)] grid lg:grid-cols-[minmax(0,1.5fr)_minmax(20rem,0.75fr)] lg:items-start lg:gap-[clamp(3rem,6vw,6rem)]">
      <form
        id="booking"
        ref={form}
        noValidate
        onSubmit={handleSubmit}
        className="min-w-0 border-b border-rule"
      >
        <BookingStep
          {...stepState(1)}
          title="What brings you in?"
          subject="treatment"
          value={visit.name}
          onEdit={() => openStep(1)}
        >
          <VisitStep
            visitId={state.visitId}
            error={state.errors.visit}
            onChoose={(visitId) => dispatch({ type: 'chooseVisit', visitId })}
            onContinue={() => continueFrom(1)}
          />
        </BookingStep>
        <BookingStep
          {...stepState(2)}
          title="Choose a time"
          subject="time"
          value={`${dayLabel}, ${timeLabel}`}
          onEdit={() => openStep(2)}
        >
          <TimeStep
            options={options}
            state={state}
            onPage={(delta) => dispatch({ type: 'pageWeek', delta })}
            onDay={(dayId) => dispatch({ type: 'chooseDay', dayId })}
            onTime={(time) => dispatch({ type: 'chooseTime', time })}
            onWindow={(window) => dispatch({ type: 'chooseWindow', window })}
            onContinue={() => continueFrom(2)}
          />
        </BookingStep>
        <BookingStep
          {...stepState(3)}
          title="Your details"
          subject="details"
          value={state.details.name}
          onEdit={() => openStep(3)}
        >
          <DetailsStep
            details={state.details}
            errors={state.errors}
            onChange={(change) => dispatch({ type: 'setDetail', ...change })}
          />
          {detailsSeen && <TurnstileWidget key={attempt} siteKey={turnstileSiteKey} />}
        </BookingStep>
        {/* Left empty by people, filled in by bots. Named so that autofill won't touch it. */}
        <div aria-hidden="true" className="sr-only">
          <label>
            Leave this empty
            <input type="text" name="hp_field" tabIndex={-1} autoComplete="off" />
          </label>
        </div>
      </form>

      <BookingSummary
        visit={visit}
        chosen={state.visitId !== null}
        dayLabel={dayLabel}
        timeTitle={options.mode === 'live' ? 'Time' : 'Preferred time'}
        timeLabel={timeLabel}
        submitLabel={submitLabel}
        pending={pending}
        alert={alert}
      />
      <BookingBar
        text={state.dayId && timeLabel ? `${formatDayShort(state.dayId)} · ${timeLabel}` : 'Choose a time'}
        openStep={state.openStep}
        submitLabel={submitLabel}
        pending={pending}
        alert={alert}
        onContinue={continueFrom}
      />
    </div>
  )
}
