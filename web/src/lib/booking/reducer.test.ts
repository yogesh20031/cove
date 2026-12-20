import { describe, expect, it } from 'vitest'
import { bookingReducer, DAYS_PER_PAGE, firstIncompleteStep, initialState, isStepDone } from './reducer'
import { addDays } from './time'
import type { BookingOptions } from './types'

const options: BookingOptions = {
  mode: 'live',
  days: Array.from({ length: 10 }, (_, i) => ({
    dayId: addDays('2026-12-21', i),
    slots: [
      { time: '10:00', available: true },
      { time: '11:30', available: false },
    ],
  })),
}

const start = initialState(options)

describe('initialState', () => {
  it('starts on the first step with nothing chosen', () => {
    expect(start).toMatchObject({ visitId: null, dayId: null, time: null, openStep: 1 })
  })

  it('moves on when the visit is in the address', () => {
    expect(initialState(options, { visit: 'checkup' })).toMatchObject({ visitId: 'checkup', openStep: 2 })
  })

  it('takes an open slot, on the right week, and goes to the details', () => {
    const dayId = addDays('2026-12-21', DAYS_PER_PAGE)
    expect(initialState(options, { day: dayId, time: '10:00' })).toMatchObject({
      visitId: 'unsure',
      dayId,
      time: '10:00',
      weekPage: 1,
      openStep: 3,
    })
  })

  it.each([
    { day: '2026-12-21', time: '11:30' },
    { day: '2030-01-01', time: '10:00' },
    { visit: 'nope' },
    { visit: ['checkup', 'child'] },
  ])('ignores %o', (params) => {
    expect(initialState(options, params)).toEqual(start)
  })

  it('opens the calendar for step=time', () => {
    expect(initialState(options, { step: 'time' })).toMatchObject({ visitId: 'unsure', openStep: 2 })
  })
})

describe('bookingReducer', () => {
  const picked = bookingReducer(bookingReducer(start, { type: 'chooseDay', dayId: '2026-12-21' }), {
    type: 'chooseTime',
    time: '10:00',
  })

  it('forgets the time when the day changes', () => {
    expect(bookingReducer(picked, { type: 'chooseDay', dayId: '2026-12-22' })).toMatchObject({
      dayId: '2026-12-22',
      time: null,
      window: null,
    })
  })

  it('clears a field’s own error as soon as it changes, and no other', () => {
    const wrong = bookingReducer(start, { type: 'setErrors', errors: { phone: 'bad', email: 'bad' } })
    const typed = bookingReducer(wrong, { type: 'setDetail', field: 'phone', value: '0412' })
    expect(typed.errors).toEqual({ email: 'bad' })
    expect(typed.details.phone).toBe('0412')
  })

  it('clears the choice errors when a choice is made', () => {
    const wrong = bookingReducer(start, { type: 'setErrors', errors: { visit: 'v', slot: 's' } })
    expect(bookingReducer(wrong, { type: 'chooseVisit', visitId: 'child' }).errors).toEqual({ slot: 's' })
    expect(bookingReducer(wrong, { type: 'chooseWindow', window: 'morning' }).errors).toEqual({ visit: 'v' })
  })

  it('never pages before the first week, and remembers the direction', () => {
    expect(bookingReducer(start, { type: 'pageWeek', delta: -1 })).toMatchObject({
      weekPage: 0,
      weekDirection: -1,
    })
  })

  it('opens a step and resets', () => {
    const moved = bookingReducer(picked, { type: 'openStep', step: 3 })
    expect(moved.openStep).toBe(3)
    expect(bookingReducer(moved, { type: 'reset', state: start })).toBe(start)
  })

  it('knows which step still needs an answer', () => {
    expect(isStepDone(picked, 2)).toBe(true)
    expect(firstIncompleteStep(picked)).toBe(1)
    expect(firstIncompleteStep(bookingReducer(picked, { type: 'chooseVisit', visitId: 'unsure' }))).toBe(3)
  })

  it('applies a later link without losing what was typed or chosen', () => {
    let state = bookingReducer(start, { type: 'chooseVisit', visitId: 'implants' })
    state = bookingReducer(state, { type: 'setDetail', field: 'name', value: 'Sam' })
    state = bookingReducer(state, { type: 'setErrors', errors: { phone: 'p' } })

    const slot = initialState(options, { day: '2026-12-22', time: '10:00' })
    const arrived = bookingReducer(state, { type: 'arrive', state: slot })
    expect(arrived).toMatchObject({
      visitId: 'implants',
      dayId: '2026-12-22',
      time: '10:00',
      openStep: 3,
      errors: {},
    })
    expect(arrived.details.name).toBe('Sam')

    const other = initialState(options, { visit: 'invisalign' })
    expect(bookingReducer(arrived, { type: 'arrive', state: other })).toMatchObject({
      visitId: 'invisalign',
      dayId: '2026-12-22',
      time: '10:00',
      openStep: 2,
    })
  })
})
