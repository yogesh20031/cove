import { FaqList } from '@/components/faq/FaqList'
import { ExternalLink } from '@/components/ui/ExternalLink'
import { Section } from '@/components/ui/Section'
import { SplitHeading } from '@/components/ui/SplitHeading'
import { TextLink } from '@/components/ui/TextLink'
import { FAQS } from '@/content/faqs'
import { PRACTICE } from '@/content/practice'

const featured = FAQS.filter((faq) => faq.featured)

export function FeaturedQuestions() {
  return (
    <Section tone="sand" aria-labelledby="faq-title">
      <div className="wrap gap-12 grid lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-24">
        <div className="lg:sticky lg:top-[calc(var(--spacing-header)+2rem)] lg:self-start">
          <SplitHeading as="h2" id="faq-title" className="text-headline">
            Questions, answered
          </SplitHeading>
          <p data-reveal className="mt-5 mb-6 max-w-136 text-lead text-ink-soft">
            Something else on your mind? Call{' '}
            <a href={PRACTICE.phone.href} className="link-underline font-semibold text-gold-text">
              {PRACTICE.phone.display}
            </a>{' '}
            or{' '}
            <ExternalLink href={PRACTICE.whatsapp} className="link-underline font-semibold text-gold-text">
              message us on WhatsApp
            </ExternalLink>
            .
          </p>
          <TextLink href="/questions">All questions</TextLink>
        </div>
        <FaqList faqs={featured} group="featured" />
      </div>
    </Section>
  )
}
