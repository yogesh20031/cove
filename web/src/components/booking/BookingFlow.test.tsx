// @vitest-environment jsdom
import '../../../test/dom'
import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'
import { initialState } from '@/lib/booking/reducer'
import type { BookingActionState, BookingOptions } from '@/lib/booking/types'
import { BookingFlow } from './BookingFlow'

const sent = vi.hoisted(() => ({ data: new Map<string, string>() }))

vi.mock('@/app/(booking)/book/actions', () => ({
  submitBooking: async (_previous: BookingActionState, data: FormData): Promise<BookingActionState> => {
    for (const [key, value] of data) if (typeof value === 'string') sent.data.set(key, value)
    return { status: 'failed' }
  },
}))
vi.mock('next/navigation', () => ({ useRouter: () => ({ refresh: () => {} }) }))
vi.mock('next/script', () => ({ default: () => null }))
// Static imports have no size outside Next's compiler, which next/image insists on.
vi.mock('next/image', () => ({ default: () => null }))

const live: BookingOptions = {
  mode: 'live',
  days: [
    {
      dayId: '2026-12-21',
      slots: [
        { time: '10:00', available: true },
        { time: '11:30', available: false },
      ],
    },
  ],
}
const request: BookingOptions = {
  mode: 'request',
  days: [{ dayId: '2026-12-21', windows: ['morning', 'evening'] }],
}

function setup(options: BookingOptions = live) {
  const user = userEvent.setup()
  const view = render(
    <BookingFlow
      options={options}
      initial={initialState(options)}
      formToken="token"
      turnstileSiteKey="key"
    />,
  )
  const step = (number: number) => {
    const section = view.container.querySelector<HTMLElement>(`[data-step="${number}"]`)
    if (!section) throw new Error(`no step ${number}`)
    return within(section)
  }
  return { user, step, summary: () => within(screen.getByRole('complementary')) }
}

describe('BookingFlow', () => {
  it('points a failed Continue at the first option', async () => {
    const { user, step } = setup()
    await user.click(step(1).getByRole('button', { name: 'Continue' }))
    const first = step(1).getByRole('radio', { name: /Porcelain veneers/ })
    expect(document.activeElement).toBe(first)
    expect(first.getAttribute('aria-describedby')).toBe('interest-error')
  })

  it('posts the choices and details, and keeps them when delivery fails', async () => {
    const { user, step, summary } = setup()
    await user.click(step(1).getByRole('radio', { name: /Check-up & clean/ }))
    expect(summary().getByText('Your check-up')).toBeTruthy()
    await user.click(step(1).getByRole('button', { name: 'Continue' }))
    await user.click(step(2).getByRole('radio', { name: /Monday 21 December, 1 times free/ }))
    await user.click(step(2).getByRole('radio', { name: '10:00am' }))
    await user.click(step(2).getByRole('button', { name: 'Continue' }))
    await user.type(step(3).getByRole('textbox', { name: 'Full name' }), 'Sam Lee')
    await user.type(step(3).getByRole('textbox', { name: 'Mobile' }), '0412 345 678')
    await user.type(step(3).getByRole('textbox', { name: 'Email' }), 'sam@example.com')
    await user.click(step(3).getByRole('checkbox', { name: /I agree/ }))
    await user.click(summary().getByRole('button', { name: 'Request this time' }))

    expect(await screen.findAllByText(/We couldn’t send your request/)).not.toHaveLength(0)
    expect(Object.fromEntries(sent.data)).toMatchObject({
      visit: 'checkup',
      dayId: '2026-12-21',
      time: '10:00',
      formToken: 'token',
      name: 'Sam Lee',
      consent: 'on',
      hp_field: '',
    })
    expect(step(3).getByRole<HTMLInputElement>('textbox', { name: 'Full name' }).value).toBe('Sam Lee')
  })

  it('applies a later link to a form already under way, keeping what was typed', async () => {
    const user = userEvent.setup()
    const flow = (formToken: string, params = {}) => (
      <BookingFlow
        options={live}
        initial={initialState(live, params)}
        formToken={formToken}
        turnstileSiteKey="key"
      />
    )
    const view = render(flow('first'))
    await user.click(screen.getByRole('radio', { name: /Dental implants/ }))
    await user.type(screen.getByRole('textbox', { name: 'Full name', hidden: true }), 'Sam')
    view.rerender(flow('second', { day: '2026-12-21', time: '10:00' }))

    const summary = within(screen.getByRole('complementary'))
    expect(summary.getByText('Dental implants')).toBeTruthy()
    expect(summary.getByText('10:00am')).toBeTruthy()
    expect(screen.getByRole<HTMLInputElement>('textbox', { name: 'Full name' }).value).toBe('Sam')
  })

  it('offers times of day in request mode', async () => {
    const { user, step, summary } = setup(request)
    await user.click(step(2).getByRole('radio', { name: 'Monday 21 December' }))
    expect(step(2).getByRole('radio', { name: 'Evening, 5pm to 7pm' })).toBeTruthy()
    expect(summary().getByRole('button', { name: 'Send request' })).toBeTruthy()
  })
})
