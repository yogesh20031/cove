import { ButtonLink } from '@/components/ui/ButtonLink'
import { ExternalLink } from '@/components/ui/ExternalLink'
import { SplitHeading } from '@/components/ui/SplitHeading'
import { PRACTICE } from '@/content/practice'
import { visitLede } from '@/content/wording'

type BookingCtaProps = {
  id: string
  title?: string
  bookLabel?: string
  bookHref?: '/book' | '/book?visit=checkup'
  lede?: string
}

export function BookingCta({
  id,
  title = 'Your first visit starts with a conversation.',
  bookLabel = 'Book an appointment',
  bookHref = '/book',
  lede = visitLede(),
}: BookingCtaProps) {
  return (
    <div>
      <SplitHeading as="h2" id={id} className="max-w-[14ch] text-visit">
        {title}
      </SplitHeading>
      <p data-reveal className="mt-7 mb-10 max-w-128 text-large text-on-forest-soft">
        {lede}
      </p>
      <div data-reveal className="gap-x-8 gap-y-5 flex flex-wrap items-center">
        <ButtonLink href={bookHref}>{bookLabel}</ButtonLink>
        <ExternalLink href={PRACTICE.whatsapp} className="link-underline text-meta font-semibold text-gold">
          Or message us on WhatsApp
        </ExternalLink>
      </div>
    </div>
  )
}
