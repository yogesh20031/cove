// Budgets from plan section 16, on the three routes that matter most. SEO is left out: every build that is
// not production is blocked from search engines on purpose.
const level = process.env.GITHUB_REF === 'refs/heads/main' ? 'error' : 'warn'
const base = 'http://localhost:3110'

module.exports = {
  ci: {
    collect: {
      startServerCommand: 'pnpm start --port 3110',
      startServerReadyPattern: 'Ready in',
      url: [`${base}/`, `${base}/treatments/porcelain-veneers`, `${base}/book`],
      numberOfRuns: 3,
      // Apply the slow network and processor for real. The simulated estimate put the largest paint at over 3s
      // on pages that measure 1.5s under the same conditions.
      settings: { throttlingMethod: 'devtools' },
    },
    assert: {
      assertions: {
        'categories:performance': [level, { minScore: 0.9 }],
        'categories:accessibility': [level, { minScore: 1 }],
        'largest-contentful-paint': [level, { maxNumericValue: 2500 }],
        'cumulative-layout-shift': [level, { maxNumericValue: 0.05 }],
        'total-blocking-time': [level, { maxNumericValue: 200 }],
      },
    },
  },
}
