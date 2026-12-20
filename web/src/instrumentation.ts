import type { Instrumentation } from 'next'
import { logError } from '@/lib/log'

// Unexpected server errors, without the request body.
export const onRequestError: Instrumentation.onRequestError = (error, _request, context) => {
  logError('request_error', error, { route: context.routePath })
}
