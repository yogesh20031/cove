import { DENTIST } from '@/content/dentist'
import { cn } from '@/lib/cn'

export function Credentials({ full = false, className }: { full?: boolean; className?: string }) {
  const rows = [
    { label: 'Memberships', value: DENTIST.memberships },
    { label: 'Registration', value: DENTIST.registration },
    ...(full ? [{ label: 'Qualifications', value: DENTIST.qualifications }] : []),
  ]
  return (
    <dl className={cn('gap-5 my-8 grid sm:grid-cols-2 sm:gap-8', className)}>
      {rows.map(({ label, value }) => (
        <div key={label}>
          <dt className="text-label font-semibold text-ink">{label}</dt>
          <dd className="mt-1 text-small text-ink-soft">{value}</dd>
        </div>
      ))}
    </dl>
  )
}
