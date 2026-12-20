'use client'

import Script from 'next/script'
import { useEffect, useRef, useState } from 'react'

type Turnstile = {
  render: (element: HTMLElement, options: { sitekey: string }) => string
  remove: (widgetId: string) => void
}

declare global {
  // Declaration merging needs an interface.
  interface Window {
    turnstile?: Turnstile
  }
}

// Cloudflare's bot check. It adds a hidden "cf-turnstile-response" field inside its container.
export function TurnstileWidget({ siteKey }: { siteKey: string }) {
  const container = useRef<HTMLDivElement>(null)
  const [ready, setReady] = useState(false)

  useEffect(() => {
    const element = container.current
    const turnstile = window.turnstile
    if (!ready || !element || !turnstile) return
    const widgetId = turnstile.render(element, { sitekey: siteKey })
    return () => turnstile.remove(widgetId)
  }, [ready, siteKey])

  return (
    <>
      <Script
        src="https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit"
        strategy="lazyOnload"
        onReady={() => setReady(true)}
      />
      <div ref={container} className="mt-6" />
    </>
  )
}
