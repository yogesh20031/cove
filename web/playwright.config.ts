import { defineConfig, devices } from '@playwright/test'

// Run `pnpm build` first: the three servers below share that build and differ only in runtime env.
const server = (port: number, env: Record<string, string>) => ({
  command: `pnpm start --port ${port}`,
  url: `http://localhost:${port}/robots.txt`,
  reuseExistingServer: !process.env.CI,
  env: { BOOKING_MODE: 'live', AVAILABILITY_PROVIDER: 'mock', BOOKING_SINK: 'log', ...env },
})

export default defineConfig({
  testDir: './e2e',
  testIgnore: process.env.PARITY ? [] : ['parity.spec.ts'],
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  reporter: process.env.CI ? [['list'], ['html', { open: 'never' }]] : 'list',
  use: { baseURL: 'http://localhost:3100', trace: 'retain-on-failure' },
  projects: [
    { name: 'chromium', use: { ...devices['Desktop Chrome'] } },
    { name: 'webkit', use: { ...devices['Desktop Safari'] } },
  ],
  webServer: [
    server(3100, {}),
    server(3101, { BOOKING_MODE: 'request' }),
    server(3102, { BOOKING_SINK: 'fail' }),
  ],
})
