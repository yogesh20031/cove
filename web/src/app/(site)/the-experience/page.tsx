import { BookingBand } from '@/components/cta/BookingBand'
import { Amenities } from '@/components/experience/Amenities'
import { ExperiencePhotos } from '@/components/experience/ExperiencePhotos'
import { Journey } from '@/components/experience/Journey'
import { StudioSection } from '@/components/home/StudioSection'
import { ParallaxController } from '@/components/motion/ParallaxController'
import { PageIntro } from '@/components/ui/PageIntro'
import { Section } from '@/components/ui/Section'
import { Split } from '@/components/ui/Split'
import { TextLink } from '@/components/ui/TextLink'
import { EXPERIENCE_INTRO, NERVOUS } from '@/content/experience'
import { SEO } from '@/content/seo'
import { pageMetadata } from '@/lib/page-metadata'

export const metadata = pageMetadata('/the-experience', SEO.experience)

export default function ExperiencePage() {
  return (
    <>
      <PageIntro title="The Bharosa experience" lede={EXPERIENCE_INTRO} />
      <Section tone="sage" aria-labelledby="journey-title">
        <div className="wrap">
          <h2 id="journey-title" className="sr-only">
            How a visit works
          </h2>
          <div className="gap-16 grid lg:grid-cols-2 lg:items-center lg:gap-24">
            <Journey />
            <ExperiencePhotos />
          </div>
          <Amenities />
        </div>
      </Section>
      <Section tone="ivory" aria-labelledby="nervous-title">
        <div className="wrap">
          <Split id="nervous-title" title={NERVOUS.title}>
            <p className="max-w-144 text-large text-ink-soft">{NERVOUS.text}</p>
            <TextLink href="/questions" className="mt-8">
              More questions, answered
            </TextLink>
          </Split>
        </div>
      </Section>
      <StudioSection />
      <BookingBand />
      <ParallaxController />
    </>
  )
}
