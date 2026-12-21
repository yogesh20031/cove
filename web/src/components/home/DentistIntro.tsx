import { Credentials } from '@/components/dentist/Credentials'
import { DentistPortrait } from '@/components/dentist/DentistPortrait'
import { Section } from '@/components/ui/Section'
import { SplitHeading } from '@/components/ui/SplitHeading'
import { TextLink } from '@/components/ui/TextLink'
import { DENTIST } from '@/content/dentist'

export function DentistIntro() {
  return (
    <Section tone="ivory" aria-labelledby="dentist-title">
      <div className="wrap gap-12 grid lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:items-center lg:gap-[clamp(4rem,7vw,7rem)]">
        <DentistPortrait />
        <div>
          <SplitHeading as="h2" id="dentist-title" className="text-headline">
            {DENTIST.name}
          </SplitHeading>
          <p className="mt-2.5 text-meta text-ink-soft">{DENTIST.role}</p>
          <blockquote data-reveal className="serif mt-9 mb-6 border-t border-rule pt-7 text-quote">
            <p>“{DENTIST.quote}”</p>
          </blockquote>
          <p className="max-w-144 text-ink-soft">{DENTIST.bio}</p>
          <Credentials />
          <TextLink href="/our-dentist">Meet Dr Shrestha</TextLink>
        </div>
      </div>
    </Section>
  )
}
