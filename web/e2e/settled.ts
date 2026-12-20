import { expect, type Page } from '@playwright/test'

/**
 * The page is interactive and anything streamed has arrived. Not 'networkidle': on a second visit
 * Chromium's background cache refreshes of prefetched routes never look finished to Playwright.
 */
export async function settled(page: Page) {
  await expect(page.locator('html')).toHaveClass(/reveal-ready/)
  await expect(page.locator('[aria-busy="true"]')).toHaveCount(0)
}
