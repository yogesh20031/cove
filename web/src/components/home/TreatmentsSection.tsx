import { Section } from '@/components/ui/Section'
import { SectionHead } from '@/components/ui/SectionHead'
import { EverydayCareFoot } from './EverydayCareFoot'
import { TreatmentsFeature } from './TreatmentsFeature'

export function TreatmentsSection() {
  return (
    <Section tone="ivory" aria-labelledby="treatments-title">
      <div className="wrap">
        <SectionHead
          id="treatments-title"
          title="Signature treatments"
          intro="Four treatments we are known for, each planned around your face, your bite and how you want to feel when you smile."
        />
        <TreatmentsFeature />
        <EverydayCareFoot />
      </div>
    </Section>
  )
}
