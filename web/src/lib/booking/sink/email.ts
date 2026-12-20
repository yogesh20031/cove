// Delivery through Resend's HTTP API: the practice gets the request, the patient an acknowledgement.
import 'server-only'
import { logEvent } from '@/lib/log'
import { patientEmail, practiceEmail, type EmailContent } from '../email-templates'
import type { BookingSink, DeliveryResult } from '../types'

type Config = { apiKey: string; from: string; to: string }
type Message = EmailContent & { from: string; to: string; reply_to: string }

async function send(apiKey: string, idempotencyKey: string, message: Message): Promise<DeliveryResult> {
  // One retry. The idempotency key stops a slow first attempt from arriving twice.
  for (let attempt = 0; attempt < 2; attempt += 1) {
    try {
      const response = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${apiKey}`,
          'Content-Type': 'application/json',
          'Idempotency-Key': idempotencyKey,
        },
        body: JSON.stringify(message),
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
      const practice = await send(apiKey, `${request.reference}-practice`, {
        ...practiceEmail(request),
        from,
        to,
        reply_to: request.patient.email,
      })
      if (!practice.ok) return practice
      const acknowledgement = await send(apiKey, `${request.reference}-patient`, {
        ...patientEmail(request),
        from,
        to: request.patient.email,
        reply_to: to,
      })
      // The practice has the request, so the booking still succeeded.
      if (!acknowledgement.ok) {
        logEvent('acknowledgement_failed', { reference: request.reference, outcome: acknowledgement.reason })
      }
      return { ok: true }
    },
  }
}
