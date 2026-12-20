import { expect, test, type Page } from '@playwright/test'

const desktop = { width: 1440, height: 900 }
const phone = { width: 390, height: 844 }

const headerFill = (page: Page) =>
  page
    .locator('header')
    .first()
    .evaluate((element) => getComputedStyle(element).backgroundColor)

test('the header turns solid once the hero is behind you', async ({ page }) => {
  await page.setViewportSize(desktop)
  await page.goto('/')
  expect(await headerFill(page)).toBe('rgba(0, 0, 0, 0)')
  await page.evaluate(() => window.scrollTo({ top: 1600, behavior: 'instant' }))
  await expect.poll(() => headerFill(page)).not.toBe('rgba(0, 0, 0, 0)')
})

test('the phone menu closes on Escape and gives focus back', async ({ page }) => {
  await page.setViewportSize(phone)
  await page.goto('/')
  const bar = page.getByLabel('Quick contact')
  // Its word changes to Close, so hold it by what it controls.
  const toggle = page.locator('header button[aria-controls]')
  await expect(bar).toBeVisible()
  await toggle.click()
  await expect(toggle).toHaveAttribute('aria-expanded', 'true')
  await expect(page.getByRole('navigation', { name: 'Menu' })).toBeVisible()
  await expect(bar).toBeHidden()
  await page.keyboard.press('Escape')
  await expect(toggle).toHaveAttribute('aria-expanded', 'false')
  await expect(toggle).toBeFocused()
})

test.describe('treatments', () => {
  const row = (page: Page, name: string) =>
    page.locator('#main').getByRole('button', { name, exact: false }).first()
  const finishTimers = (page: Page) =>
    page.evaluate(() => {
      for (const animation of document.getAnimations()) {
        const target = animation.effect instanceof KeyframeEffect ? animation.effect.target : null
        if (target?.closest('ol') && animation.playState === 'running') animation.finish()
      }
    })

  test('open in turn, pause under the pointer, and stop once you choose', async ({ page }) => {
    await page.setViewportSize(desktop)
    await page.goto('/')
    await row(page, 'Porcelain veneers').scrollIntoViewIfNeeded()
    await page.mouse.move(1400, 100)
    const pause = page.getByRole('button', { name: /^Pause: stop opening/ })
    await expect(pause).toBeVisible()
    await expect
      .poll(async () => {
        // Look before pushing the timer on, or a slow machine skips straight past the row we want.
        const open = await row(page, 'Dental implants').getAttribute('aria-expanded')
        if (open !== 'true') await finishTimers(page)
        return open
      })
      .toBe('true')

    await row(page, 'Invisalign').click()
    await expect(row(page, 'Invisalign')).toHaveAttribute('aria-expanded', 'true')
    await expect(page.getByRole('button', { name: /^Play: open each/ })).toBeVisible()
  })

  test('have no timer on a phone or with reduced motion', async ({ page }) => {
    const timerToggle = page.getByRole('button', { name: /^(Pause|Play): (stop opening|open each)/ })
    // A row that opens proves the page is interactive, so a missing toggle means there is none.
    const openARow = async () => {
      await row(page, 'Invisalign').click()
      await expect(row(page, 'Invisalign')).toHaveAttribute('aria-expanded', 'true')
      await expect(timerToggle).toHaveCount(0)
    }
    await page.setViewportSize(phone)
    await page.goto('/')
    await openARow()
    await page.setViewportSize(desktop)
    await page.emulateMedia({ reducedMotion: 'reduce' })
    await page.reload()
    await openARow()
  })
})

test('the before and after slider works from the keyboard and the pointer', async ({ page }) => {
  await page.setViewportSize(desktop)
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.goto('/')
  const slider = page.getByRole('slider', { name: 'Compare before and after' })
  await slider.scrollIntoViewIfNeeded()
  await slider.focus()
  const value = async () => Number(await slider.getAttribute('aria-valuenow'))
  const start = await value()
  await page.keyboard.press('ArrowLeft')
  expect(await value()).toBeLessThan(start)
  const box = await slider.boundingBox()
  const stage = await slider.locator('..').boundingBox()
  if (!box || !stage) throw new Error('slider not on screen')
  await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2)
  await page.mouse.down()
  await page.mouse.move(stage.x + stage.width * 0.9, box.y + box.height / 2, { steps: 5 })
  await page.mouse.up()
  expect(await value()).toBeGreaterThan(80)
})

test('arrow keys move through the studio gallery', async ({ page }) => {
  await page.setViewportSize(desktop)
  await page.goto('/the-experience')
  const lounge = page.getByRole('button', { name: /lounge/i })
  await lounge.focus()
  await expect(lounge).toHaveAttribute('aria-expanded', 'true')
  await page.keyboard.press('ArrowRight')
  const next = page.getByRole('button', { name: /Consultation/ }).and(page.locator('[aria-controls]'))
  await expect(next).toBeFocused()
  await expect(next).toHaveAttribute('aria-expanded', 'true')
  await expect(lounge).toHaveAttribute('aria-expanded', 'false')
})

test('opening one question closes the other', async ({ page }) => {
  await page.goto('/questions')
  const group = page.locator('details[name="faq-fees"]')
  await group.nth(0).locator('summary').click()
  await expect(group.nth(0)).toHaveAttribute('open', '')
  await group.nth(1).locator('summary').click()
  await expect(group.nth(1)).toHaveAttribute('open', '')
  await expect(group.nth(0)).not.toHaveAttribute('open', '')
})

test('the footer light arrives and moves, and holds still with reduced motion', async ({ page }) => {
  await page.setViewportSize(desktop)
  const footer = page.locator('footer')
  const beam = () => footer.evaluate((element) => element.style.getPropertyValue('--b'))
  await page.goto('/questions')
  await footer.scrollIntoViewIfNeeded()
  await expect(footer).toHaveAttribute('data-in', 'true')
  await expect.poll(beam).not.toBe('')
  const first = await beam()
  await expect.poll(beam, { timeout: 8000 }).not.toBe(first)

  // The wordmark is fitted to the column, not left at a fallback size.
  for (const reducedMotion of ['reduce', 'no-preference'] as const) {
    await page.emulateMedia({ reducedMotion })
    await page.reload()
    await footer.scrollIntoViewIfNeeded()
    await expect
      .poll(() =>
        footer
          .locator('[data-letter]')
          .first()
          .evaluate((letter) => letter.parentElement?.parentElement?.offsetWidth ?? 0),
      )
      .toBeGreaterThan(900)
  }
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.reload()
  await footer.scrollIntoViewIfNeeded()
  await expect(footer).toHaveAttribute('data-in', 'true')
  expect(await beam()).toBe('')
})

test('treatment rows stay visible after another one is opened', async ({ page }) => {
  await page.setViewportSize(desktop)
  await page.goto('/')
  const list = page.locator('ol[data-reveal-group]').first()
  await list.scrollIntoViewIfNeeded()
  const rows = list.locator(':scope > li')
  await expect(rows.nth(1)).toHaveCSS('opacity', '1')
  await rows.nth(1).getByRole('button').first().click()
  await rows.nth(2).getByRole('button').first().click()
  // Long enough for a wrongly hidden row to finish fading out.
  await page.waitForTimeout(1500)
  for (let i = 0; i < 4; i += 1) await expect(rows.nth(i)).toHaveCSS('opacity', '1')
})
