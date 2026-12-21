import { BookingBand } from '@/components/cta/BookingBand'
import { TreatmentIndexRow } from '@/components/treatments/TreatmentIndexRow'
import { PageIntro } from '@/components/ui/PageIntro'
import { Section } from '@/components/ui/Section'
import { SectionHead } from '@/components/ui/SectionHead'
import { TextLink } from '@/components/ui/TextLink'
import { SEO } from '@/content/seo'
import { TREATMENTS } from '@/content/treatments'
import { pageMetadata } from '@/lib/page-metadata'

export const metadata = pageMetadata('/treatments', SEO.treatments)

const EVERYDAY = [
  { name: 'Check-up & clean', href: '/everyday-care#check-ups' },
  { name: 'Children’s check-up', href: '/everyday-care#children' },
  { name: 'Fillings and repairs', href: '/everyday-care#fillings' },
  { name: 'Emergency appointment', href: '/emergency' },
] as const

export default function TreatmentsPage() {
  return (
    <>
      <PageIntro
        title="Treatments"
        lede="Cosmetic and restorative treatment planned around your face, and gentle everyday care for the whole family."
      />
      <Section tone="ivory" aria-labelledby="signature-title" className="pt-0">
        <div className="wrap">
          <h2
            id="signature-title"
            className="border-b border-ink pb-3.5 text-label font-semibold text-ink-soft"
          >
            Signature treatments
          </h2>
          <ul data-reveal-group>
            {TREATMENTS.map((treatment) => (
              <TreatmentIndexRow key={treatment.id} treatment={treatment} />
            ))}
          </ul>
        </div>
      </Section>
      <Section tone="sage" aria-labelledby="everyday-title">
        <div className="wrap">
          <SectionHead
            id="everyday-title"
            title="Everyday care"
            intro="Check-ups, cleans, children’s visits and repairs, booked directly with their own fees."
          />
          <ul data-reveal-group className="border-t border-rule">
            {EVERYDAY.map(({ name, href }) => (
              <li
                key={name}
                className="gap-4 flex flex-wrap items-center justify-between border-b border-rule py-6"
              >
                <h3 className="serif text-title">{name}</h3>
                <TextLink href={href}>Details and fees</TextLink>
              </li>
            ))}
          </ul>
        </div>
      </Section>
      <BookingBand />
    </>
  )
}
