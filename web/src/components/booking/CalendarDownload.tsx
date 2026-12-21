import { CalendarIcon } from '@/components/icons/CalendarIcon'
import { buttonClass } from '@/components/ui/button-class'
import { PRACTICE } from '@/content/practice'
import { buildIcs } from '@/lib/booking/ics'
import type { Confirmation } from '@/lib/booking/types'

type CalendarDownloadProps = {
  confirmation: Confirmation
  startUtc: string
  endUtc: string
}

export function CalendarDownload({ confirmation, startUtc, endUtc }: CalendarDownloadProps) {
  // Built on click: a Blob URL made during render would never be released.
  function download() {
    const { line1, suburb, state, postcode } = PRACTICE.address
    const file = buildIcs({
      ...confirmation,
      startUtc,
      endUtc,
      domain: window.location.hostname,
      location: `${line1}, ${suburb} ${state} ${postcode}`,
      now: new Date(),
    })
    const url = URL.createObjectURL(new Blob([file], { type: 'text/calendar' }))
    const link = document.createElement('a')
    link.href = url
    link.download = 'bharosa-dental-care-visit.ics'
    link.click()
    URL.revokeObjectURL(url)
  }

  return (
    <button type="button" onClick={download} className={buttonClass({ variant: 'forest' })}>
      <CalendarIcon />
      Add to calendar
    </button>
  )
}
