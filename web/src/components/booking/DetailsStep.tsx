import { CheckIcon } from '@/components/icons/CheckIcon'
import { ExternalLink } from '@/components/ui/ExternalLink'
import { BOOKING_COPY } from '@/content/booking'
import type { BookingDetails, DetailChange } from '@/lib/booking/reducer'
import type { FieldErrors } from '@/lib/booking/types'
import { FieldError } from './FieldError'
import { FloatingField } from './FloatingField'

type DetailsStepProps = {
  details: BookingDetails
  errors: FieldErrors
  onChange: (change: DetailChange) => void
}

const VISITED = [
  { value: 'yes', label: 'First visit' },
  { value: 'no', label: 'I’ve been before' },
] as const

export function DetailsStep({ details, errors, onChange }: DetailsStepProps) {
  return (
    <>
      <div className="gap-x-8 gap-y-7 grid sm:grid-cols-2">
        <FloatingField
          field="name"
          label="Full name"
          autoComplete="name"
          required
          value={details.name}
          error={errors.name}
          onChange={(value) => onChange({ field: 'name', value })}
        />
        <FloatingField
          field="phone"
          label="Mobile"
          type="tel"
          inputMode="tel"
          autoComplete="tel"
          required
          hint="We’ll text to confirm."
          value={details.phone}
          error={errors.phone}
          onChange={(value) => onChange({ field: 'phone', value })}
        />
        <FloatingField
          field="email"
          label="Email"
          type="email"
          autoComplete="email"
          required
          className="sm:col-span-2"
          value={details.email}
          error={errors.email}
          onChange={(value) => onChange({ field: 'email', value })}
        />
      </div>

      <fieldset className="mt-9">
        <legend className="mb-3 text-small font-semibold">Have you been to Bharosa before?</legend>
        <div className="flex flex-wrap">
          {VISITED.map(({ value, label }) => (
            <label key={value} className="relative [&+label]:-ml-px">
              <input
                type="radio"
                name="firstVisit"
                value={value}
                checked={details.firstVisit === value}
                onChange={() => onChange({ field: 'firstVisit', value })}
                className="peer inset-0 m-0 absolute cursor-pointer opacity-0"
              />
              <span className="min-h-11 px-5 relative grid place-items-center border border-rule bg-paper text-meta transition-colors duration-250 peer-checked:z-1 peer-checked:border-forest peer-checked:bg-forest peer-checked:text-on-forest peer-focus-visible:z-2 peer-focus-visible:outline-2 peer-focus-visible:outline-offset-3 peer-focus-visible:outline-gold-text">
                {label}
              </span>
            </label>
          ))}
        </div>
      </fieldset>

      <label className="mt-8 gap-4 grid cursor-pointer grid-cols-[auto_1fr] items-start">
        <input
          type="checkbox"
          role="switch"
          name="nervous"
          checked={details.nervous}
          onChange={(event) => onChange({ field: 'nervous', value: event.target.checked })}
          className="peer sr-only"
        />
        <span
          aria-hidden="true"
          className="mt-0.5 h-6 w-11 relative rounded-full bg-ink/20 transition-colors duration-300 after:top-[0.2rem] after:left-[0.2rem] after:size-[1.1rem] after:absolute after:rounded-full after:bg-paper after:shadow-sm after:transition-[translate,background-color] after:duration-350 after:ease-out peer-checked:bg-forest peer-checked:after:translate-x-5 peer-checked:after:bg-gold peer-focus-visible:outline-2 peer-focus-visible:outline-offset-3 peer-focus-visible:outline-gold-text"
        />
        <span className="gap-0.5 grid text-small text-ink-soft">
          <strong className="text-meta font-semibold text-ink">I feel nervous about the dentist</strong>
          We’ll let Dr Shrestha know, so we can go at your pace.
        </span>
      </label>

      <FloatingField
        field="note"
        label="Anything else we should know? (optional)"
        multiline
        className="mt-8"
        hint={BOOKING_COPY.noteHint}
        value={details.note}
        error={errors.note}
        onChange={(value) => onChange({ field: 'note', value })}
      />

      <p className="mt-8 max-w-144 text-label text-ink-soft">
        {BOOKING_COPY.collection} See our{' '}
        <ExternalLink href="/privacy" className="font-semibold text-link underline underline-offset-3">
          privacy policy
        </ExternalLink>
        .
      </p>

      <label className="mt-5 gap-3 grid cursor-pointer grid-cols-[auto_1fr] items-start text-small text-ink-soft">
        {/* The tick is a sibling: Firefox draws nothing inside an input. */}
        <span className="mt-0.5 relative flex size-5">
          <input
            type="checkbox"
            name="consent"
            data-field="consent"
            required
            checked={details.consent}
            onChange={(event) => onChange({ field: 'consent', value: event.target.checked })}
            aria-invalid={errors.consent ? true : undefined}
            aria-describedby={errors.consent ? 'consent-error' : undefined}
            className="peer size-5 cursor-pointer appearance-none border border-ink/40 transition-colors duration-200 checked:border-forest checked:bg-forest focus-visible:outline-gold-text aria-invalid:border-error"
          />
          <CheckIcon className="pointer-events-none absolute inset-0 m-auto size-4 scale-0 text-gold transition-transform duration-200 ease-out peer-checked:scale-100" />
        </span>
        <span>
          I agree to Bharosa Dental Care contacting me about this booking, as described in the privacy policy.
        </span>
      </label>
      <FieldError id="consent-error" message={errors.consent} />
    </>
  )
}
