import type { Metadata } from 'next'
import Image from 'next/image'
import { notFound } from 'next/navigation'
import { BookingBand } from '@/components/cta/BookingBand'
import { FaqList } from '@/components/faq/FaqList'
import { ConsultCard } from '@/components/fees/ConsultCard'
import { PriceGroup } from '@/components/fees/PriceGroup'
import { Considerations } from '@/components/treatments/Considerations'
import { RelatedTreatments } from '@/components/treatments/RelatedTreatments'
import { TreatmentFacts } from '@/components/treatments/TreatmentFacts'
import { TreatmentSteps } from '@/components/treatments/TreatmentSteps'
import { ButtonLink } from '@/components/ui/ButtonLink'
import { HairlineList } from '@/components/ui/HairlineList'
import { JsonLd } from '@/components/ui/JsonLd'
import { PageIntro } from '@/components/ui/PageIntro'
import { PhotoTag } from '@/components/ui/PhotoTag'
import { Section } from '@/components/ui/Section'
import { Split } from '@/components/ui/Split'
import { TextLink } from '@/components/ui/TextLink'
import { FEES_NOTE, PAYMENT_PLAN, TREATMENT_PRICES } from '@/content/fees'
import { TREATMENT_SEO } from '@/content/seo'
import { feeFrom, getTreatment, TREATMENTS } from '@/content/treatments'
import { pageMetadata } from '@/lib/page-metadata'
import { breadcrumbSchema } from '@/lib/structured-data'

export function generateStaticParams() {
  return TREATMENTS.map((treatment) => ({ slug: treatment.slug }))
}

export async function generateMetadata({ params }: PageProps<'/treatments/[slug]'>): Promise<Metadata> {
  const { slug } = await params
  const treatment = getTreatment(slug)
  return treatment ? pageMetadata(`/treatments/${treatment.slug}`, TREATMENT_SEO[treatment.slug]) : {}
}

export default async function TreatmentPage({ params }: PageProps<'/treatments/[slug]'>) {
  const { slug } = await params
  const treatment = getTreatment(slug)
  if (!treatment) notFound()
  const price = {
    ...TREATMENT_PRICES,
    title: 'This treatment',
    rows: TREATMENT_PRICES.rows.filter((row) => row.id === treatment.id),
  }

  return (
    <>
      <JsonLd
        data={breadcrumbSchema([
          { name: 'Home', path: '/' },
          { name: 'Treatments', path: '/treatments' },
          { name: treatment.name, path: `/treatments/${treatment.slug}` },
        ])}
      />
      <PageIntro
        title={treatment.name}
        lede={treatment.summary}
        back={{ href: '/treatments', label: 'Treatments' }}
        aside={
          <figure className="relative w-full max-w-104 overflow-hidden lg:justify-self-end">
            <Image
              src={treatment.photo.src}
              alt={treatment.photo.alt}
              sizes="(min-width: 60rem) 26rem, 100vw"
              loading="eager"
              placeholder="blur"
              className="aspect-[4/5] h-auto w-full object-cover"
            />
            <PhotoTag>{feeFrom(treatment)}</PhotoTag>
          </figure>
        }
      >
        <ButtonLink href={`/book?visit=${treatment.id}`}>
          Book a {treatment.shortName} consultation
        </ButtonLink>
        <TextLink href="/fees">See all fees</TextLink>
      </PageIntro>

      <Section tone="ivory" aria-label="Fee, time and first step" className="pt-0">
        <div className="wrap">
          <TreatmentFacts treatment={treatment} />
          <p className="mt-10 max-w-160 text-large text-ink-soft">{treatment.description}</p>
          <div className="mt-section-head">
            <Split id="suitability-title" title="Is it right for you?">
              <HairlineList items={treatment.suitability} />
            </Split>
          </div>
        </div>
      </Section>

      <Section tone="sand" aria-labelledby="steps-title">
        <div className="wrap">
          <Split id="steps-title" title="How it works">
            <TreatmentSteps steps={treatment.steps} />
          </Split>
        </div>
      </Section>

      <Section tone="ivory" aria-labelledby="treatment-fees-title">
        <div className="wrap">
          <Split id="treatment-fees-title" title="Fees">
            <PriceGroup group={price} />
            <p className="mt-6 max-w-144 text-ink-soft">{PAYMENT_PLAN}</p>
            <p className="mt-3 mb-10 max-w-144 text-label text-ink-soft">{FEES_NOTE}</p>
            <ConsultCard className="lg:static" />
          </Split>
        </div>
      </Section>

      <Section tone="sand" aria-labelledby="considerations-title">
        <div className="wrap">
          <Split id="considerations-title" title="Things to consider">
            <Considerations treatment={treatment} />
          </Split>
        </div>
      </Section>

      <Section tone="ivory" aria-labelledby="treatment-faq-title">
        <div className="wrap gap-section-head grid">
          <Split id="treatment-faq-title" title="Questions">
            <FaqList faqs={treatment.faqs} group={`faq-${treatment.id}`} />
          </Split>
          <Split id="related-title" title="Related treatments">
            <RelatedTreatments slugs={treatment.related} />
          </Split>
        </div>
      </Section>
      <BookingBand />
    </>
  )
}
