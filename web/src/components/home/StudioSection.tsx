import { Placeholder } from '@/components/ui/Placeholder'
import { Section } from '@/components/ui/Section'
import { SectionHead } from '@/components/ui/SectionHead'
import { STUDIO_INTRO } from '@/content/studio'
import { StudioGallery } from './StudioGallery'

export function StudioSection() {
  return (
    <Section tone="forest" aria-labelledby="studio-title">
      <div className="wrap">
        <SectionHead id="studio-title" title="Inside the studio" intro={STUDIO_INTRO} />
        <StudioGallery />
        <Placeholder className="mt-4">Placeholder photography.</Placeholder>
      </div>
    </Section>
  )
}
