import { ArrowIcon } from '@/components/icons/ArrowIcon'
import { buttonClass } from '@/components/ui/button-class'
import type { VisitGroup, VisitId } from '@/lib/booking/types'
import { VISITS } from '@/lib/booking/visits'
import { FieldError } from './FieldError'
import { OptionCard } from './OptionCard'

type VisitStepProps = {
  visitId: VisitId | null
  error?: string
  onChoose: (visitId: VisitId) => void
  onContinue: () => void
}

const GROUPS: readonly { id: VisitGroup; legend: string }[] = [
  { id: 'consult', legend: 'A consultation about treatment' },
  { id: 'care', legend: 'Everyday care' },
]

export function VisitStep({ visitId, error, onChoose, onContinue }: VisitStepProps) {
  return (
    <>
      <div className="gap-8 grid">
        {GROUPS.map(({ id, legend }) => (
          <fieldset key={id}>
            <legend className="mb-3 text-label font-semibold text-ink-soft">{legend}</legend>
            <div className="gap-3 grid sm:grid-cols-2">
              {VISITS.filter((visit) => visit.group === id).map((visit) => (
                <OptionCard
                  key={visit.id}
                  visit={visit}
                  checked={visit.id === visitId}
                  errorId={error ? 'interest-error' : undefined}
                  onChoose={onChoose}
                />
              ))}
            </div>
          </fieldset>
        ))}
      </div>
      <FieldError id="interest-error" message={error} />
      <button
        type="button"
        onClick={onContinue}
        className={buttonClass({ variant: 'forest', className: 'mt-8' })}
      >
        Continue
        <ArrowIcon />
      </button>
    </>
  )
}
