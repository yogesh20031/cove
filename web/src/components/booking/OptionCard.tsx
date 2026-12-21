import { CheckIcon } from '@/components/icons/CheckIcon'
import type { Visit, VisitId } from '@/lib/booking/types'
import { cn } from '@/lib/cn'

type OptionCardProps = {
  visit: Visit
  checked: boolean
  errorId?: string
  onChoose: (visitId: VisitId) => void
}

export function OptionCard({ visit, checked, errorId, onChoose }: OptionCardProps) {
  return (
    <label className={cn('relative block cursor-pointer', visit.id === 'unsure' && 'sm:col-span-2')}>
      <input
        type="radio"
        name="visit-option"
        data-field="visit"
        checked={checked}
        onChange={() => onChoose(visit.id)}
        aria-describedby={errorId}
        className="peer inset-0 m-0 absolute cursor-pointer opacity-0"
      />
      <span className="gap-1 p-5 pr-13 grid h-full border border-rule bg-paper transition-colors duration-300 peer-checked:border-forest peer-checked:bg-forest peer-checked:text-on-forest peer-hover:border-ink/45 peer-focus-visible:outline-2 peer-focus-visible:outline-offset-3 peer-focus-visible:outline-gold-text peer-checked:[&>span+span]:text-on-forest-soft">
        <span className="serif text-[1.5rem] leading-[1.1]">{visit.name}</span>
        <span className="text-small text-ink-soft">{visit.line}</span>
      </span>
      <span
        aria-hidden="true"
        className="top-5 right-5 size-5.5 absolute grid place-items-center rounded-full border border-ink/30 text-forest transition-colors duration-250 peer-checked:border-gold peer-checked:bg-gold peer-checked:[&_svg]:scale-100"
      >
        <CheckIcon className="size-3.5 scale-0 transition-transform duration-300 ease-out" />
      </span>
    </label>
  )
}
