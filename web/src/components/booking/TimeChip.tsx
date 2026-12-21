type TimeChipProps = {
  name: string
  checked: boolean
  disabled?: boolean
  errorId?: string
  label: string
  /** Read after the label, e.g. "(booked)". */
  hidden?: string
  onChoose: () => void
}

export function TimeChip({ name, checked, disabled, errorId, label, hidden, onChoose }: TimeChipProps) {
  return (
    <label className="relative">
      <input
        type="radio"
        name={name}
        data-field="slot"
        checked={checked}
        disabled={disabled}
        onChange={onChoose}
        aria-describedby={errorId}
        className="peer inset-0 m-0 absolute cursor-pointer opacity-0 disabled:cursor-not-allowed"
      />
      <span className="min-h-12 px-4 grid min-w-25 place-items-center border border-rule bg-paper text-meta tabular-nums transition-colors duration-250 peer-checked:border-forest peer-checked:bg-forest peer-checked:text-on-forest peer-hover:border-ink/45 peer-focus-visible:outline-2 peer-focus-visible:outline-offset-3 peer-focus-visible:outline-gold-text peer-disabled:border-rule peer-disabled:bg-transparent peer-disabled:text-ink/45 peer-disabled:line-through">
        {label}
        {hidden && <span className="sr-only"> {hidden}</span>}
      </span>
    </label>
  )
}
