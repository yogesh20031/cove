import { ArrowIcon } from '@/components/icons/ArrowIcon'
import { ExternalLink } from '@/components/ui/ExternalLink'
import { textLinkClass } from '@/components/ui/TextLink'
import { PRACTICE } from '@/content/practice'
import { emergencyPromise } from '@/content/wording'
import { ContactButtons } from './ContactButtons'
import { HoursTable } from './HoursTable'
import { VisitBlock } from './VisitBlock'

export function VisitInfo() {
  const { line1, suburb, state, postcode } = PRACTICE.address
  return (
    <div
      data-reveal-group
      className="gap-x-8 gap-y-10 grid border-t border-rule pt-10 md:grid-cols-2 xl:grid-cols-4 xl:gap-0"
    >
      <VisitBlock title="Address">
        <address className="leading-relaxed not-italic">
          <strong className="serif text-[1.4rem]">{PRACTICE.name}</strong>
          <br />
          {line1}
          <br />
          {suburb} {state} {postcode}
        </address>
        <ExternalLink href={PRACTICE.mapsUrl} className={`${textLinkClass} justify-self-start`}>
          Get directions
          <ArrowIcon />
        </ExternalLink>
      </VisitBlock>
      <VisitBlock title="Opening hours">
        <HoursTable />
      </VisitBlock>
      <VisitBlock title="Getting here">
        <p className="text-small text-ink-soft">
          Two reserved parking spaces in the building. Ask when you book.
        </p>
        <p className="text-small text-ink-soft">
          Bus 333 stops outside, and the coastal walk passes the door.
        </p>
      </VisitBlock>
      <VisitBlock title="Call or message">
        <ContactButtons />
        <p className="text-small text-ink-soft">In pain? {emergencyPromise()}</p>
      </VisitBlock>
    </div>
  )
}
