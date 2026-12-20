export const money = (amount: number) => `$${amount.toLocaleString('en-AU')}`

/** '14:30' → '2:30pm', '08:00' → '8am'. */
export function shortTime(clock: string) {
  const [hourPart = '', minute = '00'] = clock.split(':')
  const hour = Number(hourPart)
  const suffix = hour < 12 ? 'am' : 'pm'
  return `${hour % 12 || 12}${minute === '00' ? '' : `:${minute}`}${suffix}`
}
