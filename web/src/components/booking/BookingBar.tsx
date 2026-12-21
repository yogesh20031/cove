import { PhoneIcon } from '@/components/icons/PhoneIcon'
import { buttonClass } from '@/components/ui/button-class'
import { PRACTICE } from '@/content/practice'
import type { Step } from '@/lib/booking/reducer'

type BookingBarProps = {
  text: string
  openStep: Step
  submitLabel: string
  pending: boolean
  alert?: string
  onContinue: (step: 1 | 2) => void
}

// Below the two-column layout the summary's button is far down the page, so the next action stays in reach.
export function BookingBar({ text, openStep, submitLabel, pending, alert, onContinue }: BookingBarProps) {
  return (
    <div
      data-tone="forest"
      className="bottom-0 inset-x-0 px-gutter pt-3 pb-[calc(0.75rem+env(safe-area-inset-bottom))] fixed z-60 border-t border-forest-line bg-forest text-on-forest lg:hidden"
    >
      <div role="alert">{alert && <p className="mb-2 text-label text-error-blush">{alert}</p>}</div>
      <div className="gap-4 flex items-center justify-between">
        <p className="flex-1 text-small font-semibold">{text}</p>
        <a
          href={PRACTICE.phone.href}
          aria-label={`Call ${PRACTICE.name} on ${PRACTICE.phone.display}`}
          className="size-11 grid flex-none place-items-center border border-forest-line text-gold"
        >
          <PhoneIcon className="size-5" />
        </a>
        {/* Separate keys: turning a button into a submit button mid-click would submit the form. */}
        {openStep === 3 ? (
          <button
            key="submit"
            type="submit"
            form="booking"
            disabled={pending}
            className={buttonClass({ size: 'sm' })}
          >
            {pending ? 'Sending…' : submitLabel}
          </button>
        ) : (
          <button
            key="continue"
            type="button"
            onClick={() => onContinue(openStep)}
            className={buttonClass({ size: 'sm' })}
          >
            Continue
          </button>
        )}
      </div>
    </div>
  )
}
