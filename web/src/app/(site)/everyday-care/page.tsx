import { BookingBand } from '@/components/cta/BookingBand'
import { PriceGroup } from '@/components/fees/PriceGroup'
import { ButtonLink } from '@/components/ui/ButtonLink'
import { PageIntro } from '@/components/ui/PageIntro'
import { Section } from '@/components/ui/Section'
import { Split } from '@/components/ui/Split'
import { TextLink } from '@/components/ui/TextLink'
import { CARE_INTRO, CARE_SECTIONS } from '@/content/everyday-care'
import { EVERYDAY_PRICES } from '@/content/fees'
import { PRACTICE } from '@/content/practice'
import { SEO } from '@/content/seo'
import { pageMetadata } from '@/lib/page-metadata'

export const metadata = pageMetadata('/everyday-care', SEO.everydayCare)

export default function EverydayCarePage() {
  return (
    <>
      <PageIntro title="Everyday care" lede={CARE_INTRO}>
        <ButtonLink href="/book?visit=checkup">Book a check-up</ButtonLink>
        <TextLink href="/emergency">In pain? Emergency care</TextLink>
      </PageIntro>
      <Section tone="ivory" aria-label="Everyday visits" className="pt-0">
        <div className="wrap gap-16 grid">
          {CARE_SECTIONS.map(({ id, title, summary, facts, book }) => (
            <div key={id} id={id} className="scroll-mt-header border-t border-rule pt-10">
              <Split id={`${id}-title`} title={title}>
                <p className="max-w-144 text-large text-ink-soft">{summary}</p>
                <dl className="gap-x-10 gap-y-4 mt-6 flex flex-wrap">
                  {facts.map(({ label, value }) => (
                    <div key={label}>
                      <dt className="text-caption text-ink-soft">{label}</dt>
                      <dd className="font-semibold">{value}</dd>
                    </div>
                  ))}
                </dl>
                <div className="mt-7">
                  {book ? (
                    <ButtonLink href={`/book?visit=${book.visit}`} variant="navy">
                      {book.label}
                    </ButtonLink>
                  ) : (
                    <a href={PRACTICE.phone.href} className="link-underline font-semibold text-gold-text">
                      Call {PRACTICE.phone.display} to book
                    </a>
                  )}
                </div>
              </Split>
            </div>
          ))}
        </div>
      </Section>
      <Section tone="sand" id="fees" aria-labelledby="care-fees-title">
        <div className="wrap">
          <Split id="care-fees-title" title="Fees">
            <PriceGroup group={EVERYDAY_PRICES} />
            <TextLink href="/fees" className="mt-8">
              All fees and health funds
            </TextLink>
          </Split>
        </div>
      </Section>
      <BookingBand
        bookLabel="Book a check-up"
        bookHref="/book?visit=checkup"
        title="Due for a check-up?"
        lede="Choose a time online or call us. We claim on the spot with HICAPS, so you only pay the gap."
      />
    </>
  )
}
