import { ArrowIcon } from '@/components/icons/ArrowIcon'
import { ExternalLink } from '@/components/ui/ExternalLink'
import { HairlineList } from '@/components/ui/HairlineList'
import { JsonLd } from '@/components/ui/JsonLd'
import { PageIntro } from '@/components/ui/PageIntro'
import { Section } from '@/components/ui/Section'
import { Split } from '@/components/ui/Split'
import { textLinkClass } from '@/components/ui/TextLink'
import { VisitSection } from '@/components/visit/VisitSection'
import { PRACTICE } from '@/content/practice'
import { SEO } from '@/content/seo'
import { pageMetadata } from '@/lib/page-metadata'
import { dentistSchema } from '@/lib/structured-data'

export const metadata = pageMetadata('/visit', SEO.visit)

const GETTING_HERE = [
  'Parking: two reserved spaces in the building’s car park. Ask when you book.',
  'Bus: the 333 stops outside.',
  'On foot: the coastal walk passes the door, two minutes from Bondi Icebergs.',
  'Studio access: ask us when you book and we will tell you what to expect.',
]

export default function VisitPage() {
  const { line1, suburb, state, postcode } = PRACTICE.address
  return (
    <>
      <JsonLd data={dentistSchema()} />
      <PageIntro title="Visit us" lede={`${line1}, ${suburb} ${state} ${postcode}.`}>
        <ExternalLink href={PRACTICE.mapsUrl} className={textLinkClass}>
          Get directions
          <ArrowIcon />
        </ExternalLink>
      </PageIntro>
      <VisitSection />
      <Section tone="ivory" aria-labelledby="getting-here-title">
        <div className="wrap">
          <Split id="getting-here-title" title="Getting here">
            <HairlineList items={GETTING_HERE} />
          </Split>
        </div>
      </Section>
    </>
  )
}
