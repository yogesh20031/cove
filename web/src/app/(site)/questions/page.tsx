import { BookingBand } from '@/components/cta/BookingBand'
import { FaqList } from '@/components/faq/FaqList'
import { PageIntro } from '@/components/ui/PageIntro'
import { Section } from '@/components/ui/Section'
import { Split } from '@/components/ui/Split'
import { FAQ_GROUPS, FAQS } from '@/content/faqs'
import { PRACTICE } from '@/content/practice'
import { SEO } from '@/content/seo'
import { pageMetadata } from '@/lib/page-metadata'

export const metadata = pageMetadata('/questions', SEO.questions)

export default function QuestionsPage() {
  return (
    <>
      <PageIntro title="Questions" lede={`Something else on your mind? Call ${PRACTICE.phone.display}.`} />
      <Section tone="ivory" aria-label="Questions by topic" className="pt-0">
        <div className="wrap gap-section-head grid">
          {FAQ_GROUPS.map(({ id, title }) => (
            <Split key={id} id={`faq-${id}-title`} title={title}>
              <FaqList faqs={FAQS.filter((faq) => faq.group === id)} group={`faq-${id}`} />
            </Split>
          ))}
        </div>
      </Section>
      <BookingBand />
    </>
  )
}
