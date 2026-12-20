import { money } from '@/content/format'
import type { Treatment } from '@/content/treatments'
import { consultationFee, creditCondition } from '@/content/wording'

export function TreatmentFacts({ treatment }: { treatment: Treatment }) {
  const facts = [
    {
      label: 'Fee',
      value: `From ${money(treatment.fee.from)} ${treatment.fee.unit}`,
      note: treatment.fee.includes,
    },
    { label: 'Time', value: treatment.time, note: 'Your written plan sets out each visit' },
    { label: 'First step', value: `${consultationFee()} consultation`, note: creditCondition() },
  ]
  return (
    <dl data-reveal-group className="grid border-t border-ink md:grid-cols-3">
      {facts.map(({ label, value, note }) => (
        <div
          key={label}
          className="border-b border-rule py-6 md:border-b-0 md:px-8 md:first:pl-0 md:[&+div]:border-l md:[&+div]:border-rule"
        >
          <dt className="text-label font-semibold text-gold-text">{label}</dt>
          <dd className="serif mt-2 text-title">{value}</dd>
          <dd className="mt-2 text-small text-ink-soft">{note}</dd>
        </div>
      ))}
    </dl>
  )
}
