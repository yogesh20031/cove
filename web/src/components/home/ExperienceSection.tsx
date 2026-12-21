import { Amenities } from '@/components/experience/Amenities'
import { ExperiencePhotos } from '@/components/experience/ExperiencePhotos'
import { Journey } from '@/components/experience/Journey'
import { Section } from '@/components/ui/Section'
import { SectionHead } from '@/components/ui/SectionHead'
import { TextLink } from '@/components/ui/TextLink'
import { EXPERIENCE_INTRO } from '@/content/experience'

export function ExperienceSection() {
  return (
    <Section tone="sage" aria-labelledby="experience-title">
      <div className="wrap">
        <SectionHead id="experience-title" title="The Bharosa experience" intro={EXPERIENCE_INTRO} />
        <div className="gap-16 grid lg:grid-cols-2 lg:items-center lg:gap-24">
          <Journey />
          <ExperiencePhotos />
        </div>
        <Amenities />
        <TextLink href="/the-experience" className="mt-8">
          Inside the experience
        </TextLink>
      </div>
    </Section>
  )
}
