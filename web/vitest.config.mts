import { fileURLToPath } from 'node:url'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vitest/config'

const from = (path: string) => fileURLToPath(new URL(path, import.meta.url))

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      '@': from('./src'),
      // The real package throws outside a React Server Components build.
      'server-only': from('./test/server-only.ts'),
    },
  },
  test: { include: ['src/**/*.test.{ts,tsx}'], environment: 'node' },
})
