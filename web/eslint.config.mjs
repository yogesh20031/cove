import { defineConfig, globalIgnores } from 'eslint/config'
import nextVitals from 'eslint-config-next/core-web-vitals'
import nextTs from 'eslint-config-next/typescript'

export default defineConfig([
  ...nextVitals,
  ...nextTs,
  {
    // Next's config only loads the import plugin for these, so .cjs would crash the run.
    files: ['**/*.{js,jsx,mjs,ts,tsx,mts,cts}'],
    rules: {
      '@typescript-eslint/no-explicit-any': 'error',
      // 'never' still allows `as const`; anything else has to be narrowed properly.
      '@typescript-eslint/consistent-type-assertions': ['error', { assertionStyle: 'never' }],
      '@typescript-eslint/ban-ts-comment': [
        'error',
        { 'ts-ignore': 'allow-with-description', 'ts-expect-error': 'allow-with-description', minimumDescriptionLength: 15 },
      ],
      'no-console': 'error',
      'import/no-default-export': 'error',
      'react/forbid-dom-props': ['error', { forbid: ['style'] }],
      'react/forbid-component-props': ['error', { forbid: ['style'] }],
      'react-hooks/exhaustive-deps': 'error',
    },
  },
  {
    // Next.js and the tools require default exports in these files only.
    files: [
      'src/app/**/{page,layout,loading,error,not-found,global-error,template,default}.tsx',
      'src/app/**/{sitemap,robots,manifest,opengraph-image,icon,apple-icon}.{ts,tsx}',
      '*.config.{ts,mts,mjs,js}',
    ],
    rules: { 'import/no-default-export': 'off' },
  },
  { files: ['src/lib/log.ts'], rules: { 'no-console': 'off' } },
  globalIgnores(['.next/**', 'out/**', 'build/**', 'next-env.d.ts', 'playwright-report/**', 'test-results/**']),
])
