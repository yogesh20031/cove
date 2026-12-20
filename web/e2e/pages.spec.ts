import AxeBuilder from '@axe-core/playwright'
import { expect, test } from '@playwright/test'
import { ROUTES } from './routes'
import { settled } from './settled'

const WIDTHS = [375, 390, 768, 1024, 1280, 1440, 1920]

for (const route of ROUTES) {
  test(`${route}: loads cleanly with one heading and no sideways scroll`, async ({ page }) => {
    const problems: string[] = []
    page.on('console', (message) => {
      if (message.type() === 'error') problems.push(message.text())
    })
    page.on('pageerror', (error) => problems.push(error.message))
    // A blocked script or style is reported here even when nothing reaches the console.
    await page.addInitScript(() => {
      document.addEventListener('securitypolicyviolation', (event) => {
        // eslint-disable-next-line no-console -- runs in the browser, to reach the console listener above
        console.error(`content policy: ${event.violatedDirective} blocked ${event.blockedURI}`)
      })
    })

    const response = await page.goto(route)
    expect(response?.status()).toBe(200)
    await expect(page.locator('h1:visible')).toHaveCount(1)

    for (const width of WIDTHS) {
      await page.setViewportSize({ width, height: 800 })
      const overflow = () =>
        page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth)
      await expect.poll(overflow, { message: `sideways overflow at ${width}px` }).toBe(0)
    }
    await settled(page)
    expect(problems).toEqual([])
  })

  test(`${route}: passes the accessibility scan`, async ({ page, browserName }) => {
    test.skip(browserName !== 'chromium', 'axe results do not differ between engines')
    // Scanning mid-animation would measure half-faded text.
    await page.emulateMedia({ reducedMotion: 'reduce' })
    for (const width of [390, 1440]) {
      await page.setViewportSize({ width, height: 900 })
      await page.goto(route)
      await settled(page)
      const { violations } = await new AxeBuilder({ page })
        .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'])
        .analyze()
      const serious = violations
        .filter(({ impact }) => impact === 'serious' || impact === 'critical')
        .map(({ id, nodes }) => `${width}px ${id}: ${nodes.map((node) => node.target.join(' ')).join(', ')}`)
      expect(serious).toEqual([])
    }
  })

  test(`${route}: nothing stays hidden with reduced motion`, async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' })
    await page.goto(route)
    await settled(page)
    const hidden = await page.evaluate(() =>
      [
        ...document.querySelectorAll(
          '[data-reveal], [data-reveal-group] > *, .intro-line > span, .intro-lede, .intro-actions, .intro-panel',
        ),
      ]
        .filter((element) => getComputedStyle(element).opacity !== '1')
        .map((element) => element.outerHTML.slice(0, 120)),
    )
    expect(hidden).toEqual([])
  })
}

test('an unknown treatment is a 404', async ({ page }) => {
  const response = await page.goto('/treatments/nope')
  expect(response?.status()).toBe(404)
})
