import { BookingBand } from '@/components/cta/BookingBand'
import { FaqList } from '@/components/faq/FaqList'
import { FeesGrid } from '@/components/fees/FeesGrid'
import { FundsList } from '@/components/fees/FundsList'
import { PayingRow } from '@/components/fees/PayingRow'
import { PageIntro } from '@/components/ui/PageIntro'
import { Section } from '@/components/ui/Section'
import { Split } from '@/components/ui/Split'
import { FAQS } from '@/content/faqs'
import { FEES_INTRO } from '@/content/fees'
import { SEO } from '@/content/seo'
import { pageMetadata } from '@/lib/page-metadata'

export const metadata = pageMetadata('/fees', SEO.fees)

const feeQuestions = FAQS.filter((faq) => faq.group === 'fees')

export default function FeesPage() {
  return (
    <>
      <PageIntro title="Fees & health funds" lede={FEES_INTRO} />
      <Section tone="ivory" aria-labelledby="price-list-title" className="pt-0">
        <div className="wrap gap-section-head grid">
          <h2 id="price-list-title" className="sr-only">
            Price list
          </h2>
          <FeesGrid />
          <PayingRow />
          <FundsList />
        </div>
      </Section>
      <Section tone="sage" aria-labelledby="fee-faq-title">
        <div className="wrap">
          <Split id="fee-faq-title" title="Questions about fees">
            <FaqList faqs={feeQuestions} group="faq-fees" />
          </Split>
        </div>
      </Section>
      <BookingBand />
    </>
  )
}
