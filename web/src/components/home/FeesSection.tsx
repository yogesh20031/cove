import { FeesGrid } from '@/components/fees/FeesGrid'
import { Section } from '@/components/ui/Section'
import { SectionHead } from '@/components/ui/SectionHead'
import { TextLink } from '@/components/ui/TextLink'
import { FEES_INTRO } from '@/content/fees'

export function FeesSection() {
  return (
    <Section tone="ivory" aria-labelledby="fees-title">
      <div className="wrap">
        <SectionHead id="fees-title" title="Fees & health funds" intro={FEES_INTRO} />
        <FeesGrid />
        <TextLink href="/fees" className="mt-10">
          All fees and health funds
        </TextLink>
      </div>
    </Section>
  )
}
