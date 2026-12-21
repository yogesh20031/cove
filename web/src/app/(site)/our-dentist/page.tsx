import { BookingBand } from '@/components/cta/BookingBand'
import { Credentials } from '@/components/dentist/Credentials'
import { DentistPortrait } from '@/components/dentist/DentistPortrait'
import { Timeline } from '@/components/dentist/Timeline'
import { ExternalLink } from '@/components/ui/ExternalLink'
import { JsonLd } from '@/components/ui/JsonLd'
import { Section } from '@/components/ui/Section'
import { Split } from '@/components/ui/Split'
import { DENTIST } from '@/content/dentist'
import { SEO } from '@/content/seo'
import { pageMetadata } from '@/lib/page-metadata'
import { personSchema } from '@/lib/structured-data'

export const metadata = pageMetadata('/our-dentist', SEO.dentist)

export default function OurDentistPage() {
  return (
    <>
      <JsonLd data={personSchema()} />
      <Section tone="ivory" aria-labelledby="dentist-title" className="pt-page-top">
        <div className="wrap gap-12 grid lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:items-center lg:gap-[clamp(4rem,7vw,7rem)]">
          <DentistPortrait />
          <div>
            <h1 id="dentist-title" className="serif text-page-title intro-line">
              <span>{DENTIST.name}</span>
            </h1>
            <p className="mt-3 text-large text-ink-soft">
              {DENTIST.position}. {DENTIST.role}.
            </p>
            <blockquote className="serif mt-9 mb-6 border-t border-rule pt-7 text-quote">
              <p>“{DENTIST.quote}”</p>
            </blockquote>
            <p className="max-w-144 text-ink-soft">{DENTIST.bio}</p>
            <Credentials full />
            <ExternalLink
              href={DENTIST.registerUrl}
              className="link-underline text-meta font-semibold text-link"
            >
              Check the registration on the Nepal Medical Council register
            </ExternalLink>
          </div>
        </div>
      </Section>
      <Section tone="sage" aria-labelledby="career-title">
        <div className="wrap">
          <Split id="career-title" title="How Dr Shrestha works">
            {DENTIST.approach.map((paragraph) => (
              <p key={paragraph} className="mt-4 max-w-144 text-large text-ink-soft first:mt-0">
                {paragraph}
              </p>
            ))}
          </Split>
        </div>
      </Section>
      <Section tone="ivory" aria-labelledby="timeline-title">
        <div className="wrap">
          <h2 id="timeline-title" className="serif mb-12 text-title">
            Training & career
          </h2>
          <Timeline />
        </div>
      </Section>
      <BookingBand />
    </>
  )
}
