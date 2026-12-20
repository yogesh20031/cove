// Delivery through Brevo's HTTP API: the practice gets the request, the patient an acknowledgement.
import 'server-only'
import { PRACTICE } from '@/content/practice'
import { logEvent } from '@/lib/log'
import { patientEmail, practiceEmail, type EmailContent } from '../email-templates'
import type { BookingSink, DeliveryResult } from '../types'

type Config = { apiKey: string; from: string; to: string }
type Message = EmailContent & { from: string; to: string; replyTo: string }

async function send(
  apiKey: string,
  { from, to, replyTo, subject, text, html }: Message,
): Promise<DeliveryResult> {
  const body = JSON.stringify({
    sender: { email: from, name: PRACTICE.name },
    to: [{ email: to }],
    replyTo: { email: replyTo },
    subject,
    textContent: text,
    htmlContent: html,
  })
  // One retry. Brevo doesn't de-duplicate, so a slow first attempt can arrive twice:
  // better than losing a booking, and both copies carry the same reference.
  for (let attempt = 0; attempt < 2; attempt += 1) {
    try {
      const response = await fetch('https://api.brevo.com/v3/smtp/email', {
        method: 'POST',
        headers: { 'api-key': apiKey, 'Content-Type': 'application/json' },
        body,
        signal: AbortSignal.timeout(10_000),
      })
      if (response.ok) return { ok: true }
      if (response.status < 500) return { ok: false, reason: 'rejected' }
    } catch {
      // Network failure or timeout: go round again.
    }
  }
  return { ok: false, reason: 'unavailable' }
}

export function emailSink({ apiKey, from, to }: Config): BookingSink {
  return {
    async deliver(request) {
      const practice = await send(apiKey, {
        ...practiceEmail(request),
        from,
        to,
        replyTo: request.patient.email,
      })
      if (!practice.ok) return practice
      const acknowledgement = await send(apiKey, {
        ...patientEmail(request),
        from,
        to: request.patient.email,
        replyTo: to,
      })
      // The practice has the request, so the booking still succeeded.
      if (!acknowledgement.ok) {
        logEvent('acknowledgement_failed', { reference: request.reference, outcome: acknowledgement.reason })
      }
      return { ok: true }
    },
  }
}
