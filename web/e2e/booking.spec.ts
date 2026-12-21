import { readFile } from 'node:fs/promises'
import { expect, test, type Page } from '@playwright/test'
import { sydneyWallTimeToUtc } from '../src/lib/booking/time'

const REQUEST_MODE = 'http://localhost:3101'
const FAILING_SINK = 'http://localhost:3102'
// The form token is only accepted once a person could have filled the form in.
const HUMAN_PAUSE = 3100

test.beforeEach(async ({ page }) => {
  // The bot check is skipped on the server with test keys; don't depend on the network for its widget.
  await page.route('https://challenges.cloudflare.com/**', (route) =>
    route.fulfill({ contentType: 'text/javascript', body: '' }),
  )
})

const summary = (page: Page) => page.getByRole('complementary')
const nameField = (page: Page) => page.getByRole('textbox', { name: 'Full name' })

async function fillDetails(page: Page, phone = '0412 345 678') {
  await nameField(page).fill('Sam Lee')
  await page.getByRole('textbox', { name: 'Mobile' }).fill(phone)
  await page.getByRole('textbox', { name: 'Email' }).fill('sam@example.com')
  await page.getByRole('checkbox', { name: /I agree/ }).check()
}

/** Follows the home page's first open time, which lands on the details step. */
async function fromHeroSlot(page: Page) {
  await page.goto('/')
  await page
    .getByRole('link', { name: /^Book \w{3}, \d+ \w+/ })
    .first()
    .click()
  await expect(nameField(page)).toBeVisible()
  const params = new URL(page.url()).searchParams
  return { dayId: params.get('day') ?? '', time: params.get('time') ?? '' }
}

async function submit(page: Page, label = 'Request this time') {
  await page.waitForTimeout(HUMAN_PAUSE)
  await summary(page).getByRole('button', { name: label }).click()
}

test('a slot from the home page arrives chosen', async ({ page }) => {
  await fromHeroSlot(page)
  await expect(summary(page)).toContainText('Not sure yet')
  await expect(summary(page)).not.toContainText('Not chosen')
})

test('a check-up shows its own length and fee', async ({ page }) => {
  await page.goto('/book?visit=checkup')
  await expect(summary(page)).toContainText('Your check-up')
  await expect(summary(page)).toContainText('60 minutes')
  await expect(summary(page)).toContainText('from Rs\u00a02,400')
})

test('books by hand, step by step', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 })
  await page.goto('/book')
  await page.locator('label', { hasText: 'Check-up & clean' }).click()
  await page.locator('[data-step="1"]').getByRole('button', { name: 'Continue' }).click()
  await page.locator('label:has(input[name="day-option"]:not(:disabled))').first().click()
  await page.locator('label:has(input[name="time-option"]:not(:disabled))').first().click()
  await page.locator('[data-step="2"]').getByRole('button', { name: 'Continue' }).click()
  await expect(nameField(page)).toBeFocused()
  await fillDetails(page)
  await submit(page)

  const heading = page.getByRole('heading', { name: 'Thank you, Sam.' })
  await expect(heading).toBeFocused()
  await expect(page.locator('dl')).toContainText(/CD-[A-HJ-NP-Z2-9]{6}/)
  await expect(page.locator('main')).toContainText('We’ll text 0412 345 678')
  await expect(page.locator('h1')).toBeHidden()

  // Leaving and coming back starts a new booking.
  await page.getByRole('link', { name: 'Back to home' }).click()
  await expect(page.locator('#hero')).toBeVisible()
  await page.getByRole('banner').getByRole('link', { name: 'Book an appointment' }).click()
  await expect(page.getByRole('heading', { name: 'Book an appointment' })).toBeVisible()
  await expect(heading).toBeHidden()
  await expect(summary(page)).toContainText('Not chosen')
})

test('a slot picked on the home page wins over a half-filled form', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 })
  await page.goto('/')
  await page.getByRole('banner').getByRole('link', { name: 'Book an appointment' }).click()
  await page.locator('label', { hasText: 'Dental implants' }).click()
  await page.getByRole('banner').getByRole('link', { name: 'Bharosa Dental Care, home' }).click()
  await page
    .getByRole('link', { name: /^Book \w{3}, \d+ \w+/ })
    .first()
    .click()
  await expect(nameField(page)).toBeVisible()
  await expect(summary(page)).not.toContainText('Not chosen')
  // The treatment picked before is still the one being booked.
  await expect(summary(page)).toContainText('Dental implants')
})

test('a treatment picked elsewhere replaces the earlier choice and keeps what was typed', async ({
  page,
}) => {
  await page.setViewportSize({ width: 1440, height: 900 })
  await fromHeroSlot(page)
  await nameField(page).fill('Sam Lee')
  await page.getByRole('banner').getByRole('link', { name: 'Treatments' }).click()
  await page
    .getByRole('link', { name: 'Book an appointment' })
    .and(page.locator('[href="/book?visit=invisalign"]'))
    .click()
  await expect(summary(page)).toContainText('Invisalign')
  await expect(summary(page)).not.toContainText('Not chosen')
  await page.locator('[data-step="2"]').getByRole('button', { name: 'Continue' }).click()
  await expect(nameField(page)).toHaveValue('Sam Lee')
})

test.describe('from another time zone', () => {
  test.use({ timezoneId: 'America/New_York' })

  test('the calendar file holds the Sydney time', async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 })
    const { dayId, time } = await fromHeroSlot(page)
    await fillDetails(page)
    await submit(page)
    const downloading = page.waitForEvent('download')
    await page.getByRole('button', { name: 'Add to calendar' }).click()
    const file = await (await downloading).path()
    const stamp = sydneyWallTimeToUtc(dayId, time).toISOString().replace(/[-:]/g, '').replace('.000', '')
    expect(await readFile(file, 'utf8')).toContain(`DTSTART:${stamp}`)
  })
})

test('Continue with nothing chosen points at the problem', async ({ page }) => {
  await page.goto('/book')
  await page.locator('[data-step="1"]').getByRole('button', { name: 'Continue' }).click()
  const first = page.getByRole('radio', { name: /Porcelain veneers/ })
  await expect(first).toBeFocused()
  await expect(first).toHaveAttribute('aria-describedby', 'interest-error')
  await first.check()
  await expect(first).not.toHaveAttribute('aria-describedby', 'interest-error')
})

test('a wrong mobile is named and focused', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 })
  await fromHeroSlot(page)
  await fillDetails(page, '02 9000 0000')
  await summary(page).getByRole('button', { name: 'Request this time' }).click()
  const phone = page.getByRole('textbox', { name: 'Mobile' })
  await expect(phone).toBeFocused()
  await expect(phone).toHaveAttribute('aria-describedby', 'phone-hint phone-error')
  await phone.fill('0412 345 678')
  await expect(phone).toHaveAttribute('aria-describedby', 'phone-hint')
})

test('the phone bar walks through the steps', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 })
  await page.goto('/book?visit=unsure')
  const bar = page.locator('[data-step]').locator('xpath=ancestor::form/following-sibling::div')
  await expect(bar).toContainText('Choose a time')
  await page.locator('label:has(input[name="day-option"]:not(:disabled))').first().click()
  await page.locator('label:has(input[name="time-option"]:not(:disabled))').first().click()
  await expect(bar).toContainText(' · ')
  await bar.getByRole('button', { name: 'Continue' }).click()
  await expect(bar.getByRole('button', { name: 'Request this time' })).toBeVisible()
})

test('when delivery fails, the phone is offered and nothing typed is lost', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 })
  await page.goto(`${FAILING_SINK}/book?step=time`)
  await page.locator('label:has(input[name="day-option"]:not(:disabled))').first().click()
  await page.locator('label:has(input[name="time-option"]:not(:disabled))').first().click()
  await page.locator('[data-step="2"]').getByRole('button', { name: 'Continue' }).click()
  await fillDetails(page)
  await page.locator('label', { hasText: 'been before' }).click()
  await submit(page)
  await expect(summary(page).getByRole('alert')).toContainText('Please call 02 9000 0000')
  await expect(nameField(page)).toHaveValue('Sam Lee')
  await expect(page.getByRole('checkbox', { name: /I agree/ })).toBeChecked()
  await expect(page.getByRole('radio', { name: 'I’ve been before' })).toBeChecked()
})

test('request mode asks for a time of day', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 })
  await page.goto(`${REQUEST_MODE}/book?visit=child`)
  await expect(page.locator('main')).toContainText('Choose a day that suits you')
  await page.locator('label:has(input[name="day-option"])').nth(1).click()
  await page.locator('label:has(input[name="window-option"])', { hasText: 'Morning' }).click()
  await page.locator('[data-step="2"]').getByRole('button', { name: 'Continue' }).click()
  await fillDetails(page)
  await submit(page, 'Send request')
  await expect(page.getByRole('heading', { name: 'Thank you, Sam.' })).toBeVisible()
  await expect(page.locator('main')).toContainText('in the morning')
  await expect(page.locator('main')).toContainText('with a time.')
  await expect(page.getByRole('button', { name: 'Add to calendar' })).toHaveCount(0)
})
