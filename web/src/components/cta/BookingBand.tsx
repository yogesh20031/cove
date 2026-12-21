import { Section } from '@/components/ui/Section'
import { BookingCta } from './BookingCta'

type BookingBandProps = Omit<Parameters<typeof BookingCta>[0], 'id'>

// Ends every inner page.
export function BookingBand(props: BookingBandProps) {
  return (
    <Section tone="forest" aria-labelledby="booking-band-title">
      <div className="wrap">
        <BookingCta id="booking-band-title" {...props} />
      </div>
    </Section>
  )
}
