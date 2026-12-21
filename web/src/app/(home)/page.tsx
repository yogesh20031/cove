import { DentistIntro } from '@/components/home/DentistIntro'
// Experience section is switched off for now. To bring it back, restore this import and the line below.
// import { ExperienceSection } from '@/components/home/ExperienceSection'
import { FactsStrip } from '@/components/home/FactsStrip'
import { FeaturedQuestions } from '@/components/home/FeaturedQuestions'
import { FeesSection } from '@/components/home/FeesSection'
import { Hero } from '@/components/home/Hero'
import { SmileStudy } from '@/components/home/SmileStudy'
import { StudioSection } from '@/components/home/StudioSection'
import { TreatmentsSection } from '@/components/home/TreatmentsSection'
import { ParallaxController } from '@/components/motion/ParallaxController'
import { JsonLd } from '@/components/ui/JsonLd'
import { VisitSection } from '@/components/visit/VisitSection'
import { SEO } from '@/content/seo'
import { pageMetadata } from '@/lib/page-metadata'
import { dentistSchema } from '@/lib/structured-data'

export const metadata = { ...pageMetadata('/', SEO.home), title: { absolute: SEO.home.title } }

export default function HomePage() {
  return (
    <>
      <JsonLd data={dentistSchema()} />
      <Hero />
      <FactsStrip />
      <TreatmentsSection />
      <DentistIntro />
      {/* <ExperienceSection /> */}
      <FeesSection />
      <SmileStudy />
      <StudioSection />
      <FeaturedQuestions />
      <VisitSection />
      <ParallaxController />
    </>
  )
}
