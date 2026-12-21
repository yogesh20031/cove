// Nepali rupees, written the way people write them: Rs 5,000, with lakh grouping above that (Rs 2,40,000).
// Done by hand rather than with Intl: the server and each browser ship different locale data, and a
// different answer on the client would not match the server's HTML.
function lakhGrouped(whole: string) {
  if (whole.length <= 3) return whole
  const last3 = whole.slice(-3)
  const rest = whole.slice(0, -3).replace(/\B(?=(\d{2})+$)/g, ',')
  return `${rest},${last3}`
}

// Whole rupees only: no fee here has paisa. The no-break space keeps "Rs" on the same line as the amount.
export const money = (amount: number) => `Rs\u00a0${lakhGrouped(String(Math.round(amount)))}`

/** '14:30' → '2:30pm', '08:00' → '8am'. */
export function shortTime(clock: string) {
  const [hourPart = '', minute = '00'] = clock.split(':')
  const hour = Number(hourPart)
  const suffix = hour < 12 ? 'am' : 'pm'
  return `${hour % 12 || 12}${minute === '00' ? '' : `:${minute}`}${suffix}`
}
