// A review tool, not a test: screenshots the site beside the prototype it was ported from.
//   PARITY=1 pnpm exec playwright test parity --project=chromium
// Images land in ../.impeccable/review (gitignored).
import { join } from 'node:path'
import { pathToFileURL } from 'node:url'
import { test, type Page } from '@playwright/test'

const out = join(process.cwd(), '..', '.impeccable', 'review', 'site')
const prototype = (file: string) => pathToFileURL(join(process.cwd(), '..', 'prototype', file)).href

const SHOTS = [
  { name: 'home-site', url: '/' },
  { name: 'home-proto', url: prototype('index.html') },
  { name: 'treatments-site', url: '/treatments' },
  { name: 'treatment-site', url: '/treatments/porcelain-veneers' },
  { name: 'everyday-site', url: '/everyday-care' },
  { name: 'emergency-site', url: '/emergency' },
  { name: 'dentist-site', url: '/our-dentist' },
  { name: 'experience-site', url: '/the-experience' },
  { name: 'fees-site', url: '/fees' },
  { name: 'questions-site', url: '/questions' },
  { name: 'visit-site', url: '/visit' },
  { name: 'privacy-site', url: '/privacy' },
  { name: 'book-site', url: '/book' },
  { name: 'book-proto', url: prototype('book.html') },
]

const SIZES = [
  { label: '1440', width: 1440, height: 900, slice: 1800 },
  { label: '390', width: 390, height: 844, slice: 1600 },
]

async function settle(page: Page) {
  // Walk the page so lazy images load, then return to the top.
  await page.evaluate(async () => {
    for (let y = 0; y < document.body.scrollHeight; y += window.innerHeight / 2) {
      window.scrollTo({ top: y, behavior: 'instant' })
      await new Promise((resolve) => setTimeout(resolve, 60))
    }
    window.scrollTo({ top: 0, behavior: 'instant' })
  })
  await page.waitForLoadState('networkidle')
  await page.waitForTimeout(400)
}

for (const size of SIZES) {
  for (const shot of SHOTS) {
    test(`${shot.name} at ${size.label}`, async ({ page }) => {
      const problems: string[] = []
      page.on('console', (message) => {
        if (message.type() === 'error' || message.type() === 'warning') problems.push(message.text())
      })
      page.on('pageerror', (error) => problems.push(error.message))
      await page.setViewportSize({ width: size.width, height: size.height })
      // Reveals are instant under reduced motion, so nothing is caught half-way.
      await page.emulateMedia({ reducedMotion: 'reduce' })
      await page.goto(shot.url)
      await settle(page)
      const { height, overflow } = await page.evaluate(() => ({
        height: document.documentElement.scrollHeight,
        overflow: document.documentElement.scrollWidth - document.documentElement.clientWidth,
      }))
      for (let y = 0, part = 1; y < height; y += size.slice, part += 1) {
        await page.screenshot({
          path: join(out, `${shot.name}-${size.label}-${part}.png`),
          fullPage: true,
          clip: { x: 0, y, width: size.width, height: Math.min(size.slice, height - y) },
        })
      }
      const report = `${shot.name}@${size.label}: ${height}px tall, sideways overflow ${overflow}px`
      process.stdout.write(`${report}${problems.length ? `\n  ${problems.join('\n  ')}` : ''}\n`)
    })
  }
}
