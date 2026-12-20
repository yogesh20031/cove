// @vitest-environment jsdom
import { setMedia } from '../../../test/dom'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'
import { TreatmentsFeature } from './TreatmentsFeature'

// Static imports have no size outside Next's compiler, which next/image insists on.
vi.mock('next/image', () => ({ default: () => null }))
setMedia('(min-width: 60rem)', true)

describe('TreatmentsFeature', () => {
  it('stops its timer when a treatment is chosen, and can be restarted', async () => {
    const user = userEvent.setup()
    render(<TreatmentsFeature />)
    expect(screen.getByRole('button', { name: /^Pause: stop/ })).toBeTruthy()
    const row = screen.getByRole('button', { name: /Invisalign/, expanded: false })
    await user.click(row)
    expect(row.getAttribute('aria-expanded')).toBe('true')
    await user.click(screen.getByRole('button', { name: /^Play: open/ }))
    expect(screen.getByRole('button', { name: /^Pause: stop/ })).toBeTruthy()
  })
})
