import type { TreatmentStep } from '@/content/treatments'

export function TreatmentSteps({ steps }: { steps: readonly TreatmentStep[] }) {
  return (
    <ol data-reveal-group className="border-b border-rule">
      {steps.map(({ name, text }, index) => (
        <li key={name} className="gap-x-4 grid grid-cols-[3.5rem_1fr] border-t border-rule py-7">
          <span className="row-span-2 pt-2 text-label font-semibold text-gold-text tabular-nums">
            {String(index + 1).padStart(2, '0')}
          </span>
          <h3 className="serif text-title">{name}</h3>
          <p className="mt-2 max-w-128 text-ink-soft">{text}</p>
        </li>
      ))}
    </ol>
  )
}
