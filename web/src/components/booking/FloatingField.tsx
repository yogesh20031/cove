import type { HTMLAttributes, HTMLInputTypeAttribute } from 'react'
import type { BookingField } from '@/lib/booking/types'
import { cn } from '@/lib/cn'
import { FieldError } from './FieldError'

type FloatingFieldProps = {
  field: BookingField & ('name' | 'phone' | 'email' | 'note')
  label: string
  value: string
  onChange: (value: string) => void
  error?: string
  hint?: string
  type?: HTMLInputTypeAttribute
  inputMode?: HTMLAttributes<HTMLInputElement>['inputMode']
  autoComplete?: string
  multiline?: boolean
  required?: boolean
  className?: string
}

const control =
  'peer w-full rounded-none border-0 border-b border-ink/30 bg-transparent pt-6.5 pb-2.5 text-lead text-ink transition-colors duration-250 focus:border-forest focus:shadow-[0_1px_0_0_var(--color-forest)] focus:outline-none aria-invalid:border-error'

// The label sits in the field until it has focus or a value, then moves up.
const labelClass =
  'pointer-events-none absolute top-6 left-0 origin-top-left text-lead text-ink-soft transition-[translate,scale,color] duration-300 ease-out peer-focus:-translate-y-5.5 peer-focus:scale-80 peer-focus:text-gold-text peer-[:not(:placeholder-shown)]:-translate-y-5.5 peer-[:not(:placeholder-shown)]:scale-80 peer-[:not(:placeholder-shown)]:text-gold-text'

export function FloatingField({
  field,
  label,
  value,
  onChange,
  error,
  hint,
  multiline,
  required,
  className,
  ...input
}: FloatingFieldProps) {
  const hintId = hint ? `${field}-hint` : undefined
  const describedBy = cn(hintId, error && `${field}-error`) || undefined
  const shared = {
    id: field,
    name: field,
    'data-field': field,
    value,
    placeholder: ' ',
    required,
    'aria-invalid': error ? true : undefined,
    'aria-describedby': describedBy,
  }

  return (
    <div className={cn('relative', className)}>
      {multiline ? (
        <textarea
          {...shared}
          rows={3}
          onChange={(event) => onChange(event.target.value)}
          className={cn(control, 'min-h-26 resize-y')}
        />
      ) : (
        <input
          {...shared}
          {...input}
          onChange={(event) => onChange(event.target.value)}
          className={control}
        />
      )}
      <label htmlFor={field} className={labelClass}>
        {label}
      </label>
      {hint && (
        <p id={hintId} className="mt-2 text-caption text-ink-soft">
          {hint}
        </p>
      )}
      <FieldError id={`${field}-error`} message={error} />
    </div>
  )
}
