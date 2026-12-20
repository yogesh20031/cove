// The only module that writes to the console. The data type has no room for names, numbers, emails or
// notes, so patient details can't end up in logs by accident.
type LogData = {
  reference?: string
  mode?: 'live' | 'request'
  outcome?: string
  status?: number
  route?: string
}

export function logEvent(event: string, data: LogData = {}) {
  console.warn(JSON.stringify({ event, ...data }))
}

export function logError(event: string, error: unknown, data: LogData = {}) {
  const detail =
    error instanceof Error ? { name: error.name, message: error.message } : { name: typeof error }
  console.error(JSON.stringify({ event, ...detail, ...data }))
}
