'use client'

import { Button } from '@/components/ui/Button'
import { PageIntro } from '@/components/ui/PageIntro'
import { PRACTICE } from '@/content/practice'

export default function ErrorPage({ unstable_retry }: { unstable_retry: () => void }) {
  return (
    <main id="main" className="min-h-svh">
      <PageIntro title="Something went wrong on our side." lede="Try again, or call us and we’ll help.">
        <Button variant="forest" onClick={() => unstable_retry()}>
          Try again
        </Button>
        <a href={PRACTICE.phone.href} className="link-underline font-semibold">
          Call {PRACTICE.phone.display}
        </a>
      </PageIntro>
    </main>
  )
}
