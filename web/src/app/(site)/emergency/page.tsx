import { PhoneIcon } from '@/components/icons/PhoneIcon'
import { ExternalLink } from '@/components/ui/ExternalLink'
import { HairlineList } from '@/components/ui/HairlineList'
import { PageIntro } from '@/components/ui/PageIntro'
import { Placeholder } from '@/components/ui/Placeholder'
import { Section } from '@/components/ui/Section'
import { Split } from '@/components/ui/Split'
import { buttonClass } from '@/components/ui/button-class'
import { HoursTable } from '@/components/visit/HoursTable'
import { EMERGENCY } from '@/content/emergency'
import { EVERYDAY_PRICES } from '@/content/fees'
import { PRACTICE } from '@/content/practice'
import { SEO } from '@/content/seo'
import { emergencyPromise } from '@/content/wording'
import { pageMetadata } from '@/lib/page-metadata'

export const metadata = pageMetadata('/emergency', SEO.emergency)

const fee = EVERYDAY_PRICES.rows.find((row) => row.id === 'emergency')

// Designed for someone in pain on a phone: the first screen is the call.
export default function EmergencyPage() {
  return (
    <>
      <PageIntro tone="forest" title={EMERGENCY.title} lede={emergencyPromise()}>
        <a
          href={PRACTICE.phone.href}
          className={buttonClass({ className: 'min-h-16 w-full text-large sm:w-auto sm:px-10' })}
        >
          <PhoneIcon className="size-6" />
          Call {PRACTICE.phone.display}
        </a>
        <ExternalLink href={PRACTICE.whatsapp} className="link-underline text-meta font-semibold text-gold">
          Or message us on WhatsApp
        </ExternalLink>
        {fee && (
          <p className="w-full text-small text-on-forest-soft">
            Emergency appointment {fee.price}. {EMERGENCY.afterHours}
          </p>
        )}
      </PageIntro>
      <Section tone="ivory" aria-labelledby="counts-title">
        <div className="wrap gap-section-head grid">
          <Split id="counts-title" title="What counts as an emergency">
            <HairlineList items={EMERGENCY.counts} />
          </Split>
          <Split id="hospital-title" title="Go to a hospital emergency department if">
            <HairlineList items={EMERGENCY.hospital} />
            <p className="mt-5 font-semibold">In a life-threatening emergency, call 000.</p>
            <Placeholder className="mt-4">Both lists are waiting for Dr Shrestha’s approval.</Placeholder>
          </Split>
          <Split id="hours-title" title="Opening hours">
            <HoursTable />
            <p className="mt-5 text-ink-soft">{EMERGENCY.afterHours}</p>
          </Split>
        </div>
      </Section>
    </>
  )
}
