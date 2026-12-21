import { PageIntro } from '@/components/ui/PageIntro'
import { Placeholder } from '@/components/ui/Placeholder'
import { LEGAL_PLACEHOLDER_NOTE, type LegalPage } from '@/content/legal'
import { LegalText } from './LegalText'

export function LegalDocument({ page }: { page: LegalPage }) {
  return (
    <>
      <PageIntro title={page.title} lede={page.lede} back={{ href: '/', label: 'Back to home' }}>
        <Placeholder className="max-w-144 bg-sage px-4 py-3.5">{LEGAL_PLACEHOLDER_NOTE}</Placeholder>
      </PageIntro>
      <div className="wrap gap-10 pb-section grid lg:grid-cols-[12rem_minmax(0,42rem)] lg:items-start lg:gap-24">
        <nav
          aria-label="On this page"
          className="gap-x-6 gap-y-3 flex flex-wrap border-b border-rule pb-4 text-small font-semibold lg:sticky lg:top-[calc(var(--spacing-header)+2rem)] lg:flex-col lg:border-t lg:border-b-0 lg:border-ink lg:pt-4 lg:pb-0"
        >
          {page.sections.map(({ id, heading }) => (
            <a key={id} href={`#${id}`} className="text-ink-soft hover:text-ink">
              {heading}
            </a>
          ))}
        </nav>
        <div className="gap-12 grid">
          {page.sections.map(({ id, heading, body }) => (
            <section
              key={id}
              id={id}
              aria-labelledby={`${id}-title`}
              className="scroll-mt-[calc(var(--spacing-header)+2rem)]"
            >
              <h2 id={`${id}-title`} className="serif text-title">
                {heading}
              </h2>
              {body.map((parts, index) => (
                <p key={index} className="mt-3 max-w-[65ch] text-ink-soft">
                  <LegalText parts={parts} />
                </p>
              ))}
            </section>
          ))}
        </div>
      </div>
    </>
  )
}
