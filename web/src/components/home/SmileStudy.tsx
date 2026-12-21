import { Section } from '@/components/ui/Section'
import { SplitHeading } from '@/components/ui/SplitHeading'
import { SMILE_STUDY, SMILE_STUDY_COPY as copy } from '@/content/smile-study'
import { isProduction } from '@/lib/is-production'
import { PHOTOS } from '@/content/images'
import { BeforeAfter } from './BeforeAfter'

export function SmileStudy() {
  if (SMILE_STUDY.status === 'none' || (SMILE_STUDY.status === 'demo' && isProduction)) return null
  const demo = SMILE_STUDY.status === 'demo'

  return (
    <Section tone="forest" aria-labelledby="study-title">
      <div className="wrap gap-12 grid items-center lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.6fr)] lg:gap-20">
        <div>
          <SplitHeading as="h2" id="study-title" className="text-headline">
            {copy.title}
          </SplitHeading>
          {demo && (
            <p className="mt-6 max-w-112 text-label text-on-forest-label">
              <strong className="font-semibold">{copy.demoLabel}.</strong> {copy.demoNote}
            </p>
          )}
          <p className="mt-6 max-w-112 text-lead text-on-forest-soft">{copy.lede}</p>
          <dl data-reveal-group className="my-9 grid border-t border-forest-line">
            {SMILE_STUDY.caseFacts.map(({ label, value }) => (
              <div
                key={label}
                className="gap-4 flex justify-between border-b border-forest-line py-3.5 text-small"
              >
                <dt className="text-on-forest-soft">{label}</dt>
                <dd className="text-right">{value}</dd>
              </div>
            ))}
          </dl>
          <p className="max-w-120 text-micro leading-relaxed text-on-forest/62">
            {!demo && `${copy.consentNote} `}
            {copy.risk}
          </p>
        </div>
        <BeforeAfter before={SMILE_STUDY.before} after={SMILE_STUDY.after} alt={PHOTOS.smileStudy.alt} />
      </div>
    </Section>
  )
}
