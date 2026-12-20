// @vitest-environment jsdom
import { setMedia } from '../../../test/dom'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'
import { PHOTOS } from '@/content/images'
import { BeforeAfter } from './BeforeAfter'

// Static imports have no size outside Next's compiler, which next/image insists on.
vi.mock('next/image', () => ({ default: () => null }))
setMedia('(prefers-reduced-motion: reduce)', true)

describe('BeforeAfter', () => {
  it('moves from the keyboard and says where it is', async () => {
    const user = userEvent.setup()
    const { src, alt } = PHOTOS.smileStudy
    render(<BeforeAfter before={src} after={src} alt={alt} />)
    const slider = screen.getByRole('slider', { name: 'Compare before and after' })
    slider.focus()
    await user.keyboard('{Home}')
    expect(slider.getAttribute('aria-valuenow')).toBe('0')
    await user.keyboard('{End}')
    expect(slider.getAttribute('aria-valuetext')).toBe('100% before')
  })
})
