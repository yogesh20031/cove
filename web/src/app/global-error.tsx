'use client'

import { PRACTICE } from '@/content/practice'
import './globals.css'

// Replaces the root layout, so it brings its own document and leans on nothing that could have failed.
export default function GlobalError({ unstable_retry }: { unstable_retry: () => void }) {
  return (
    <html lang="en-AU">
      <body>
        <main className="wrap py-section">
          <h1 className="serif text-headline">Something went wrong on our side.</h1>
          <p className="mt-5 text-large text-ink-soft">
            Try again, or call us on{' '}
            <a href={PRACTICE.phone.href} className="link-underline font-semibold text-ink">
              {PRACTICE.phone.display}
            </a>
            .
          </p>
          <button
            type="button"
            onClick={() => unstable_retry()}
            className="mt-8 min-h-13 bg-forest px-7 font-semibold text-on-forest"
          >
            Try again
          </button>
        </main>
      </body>
    </html>
  )
}
