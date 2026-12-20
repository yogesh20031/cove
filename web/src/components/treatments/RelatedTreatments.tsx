import Link from 'next/link'
import { ArrowIcon } from '@/components/icons/ArrowIcon'
import { feeFrom, TREATMENTS, type TreatmentSlug } from '@/content/treatments'

export function RelatedTreatments({ slugs }: { slugs: readonly TreatmentSlug[] }) {
  const related = TREATMENTS.filter((treatment) => slugs.includes(treatment.slug))
  return (
    <ul data-reveal-group className="border-t border-rule">
      {related.map((treatment) => (
        <li key={treatment.slug} className="border-b border-rule">
          <Link
            href={`/treatments/${treatment.slug}`}
            className="gap-6 group flex items-center justify-between py-6"
          >
            <span className="serif text-title group-hover:text-ink-soft">{treatment.name}</span>
            <span className="gap-4 flex items-center text-label font-semibold text-gold-text">
              {feeFrom(treatment)}
              <ArrowIcon />
            </span>
          </Link>
        </li>
      ))}
    </ul>
  )
}
