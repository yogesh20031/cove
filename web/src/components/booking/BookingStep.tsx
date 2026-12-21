import type { ReactNode } from 'react'
import { CheckIcon } from '@/components/icons/CheckIcon'
import { textLinkClass } from '@/components/ui/TextLink'
import type { Step } from '@/lib/booking/reducer'
import { cn } from '@/lib/cn'
import styles from './booking.module.css'

type BookingStepProps = {
  step: Step
  title: string
  open: boolean
  done: boolean
  /** What was chosen, shown once the step closes. */
  value: string
  /** Completes "Change …" for screen readers. */
  subject: string
  onEdit: () => void
  children: ReactNode
}

export function BookingStep({ step, title, open, done, value, subject, onEdit, children }: BookingStepProps) {
  const closed = done && !open
  const titleId = `step${step}-title`
  return (
    <section data-step={step} aria-labelledby={titleId} className="scroll-mt-header border-t border-rule">
      <div className="gap-x-3 py-7 grid grid-cols-[2.25rem_1fr_auto] items-baseline sm:grid-cols-[3rem_1fr_auto]">
        <span
          aria-hidden="true"
          className="gap-1.5 flex items-center text-label font-semibold text-gold-text tabular-nums"
        >
          {closed && <CheckIcon className="size-3" />}
          {`0${step}`}
        </span>
        <h2
          id={titleId}
          className={cn(
            'serif leading-[1.1] transition-[color,font-size] duration-300 ease-out',
            closed ? 'text-[clamp(1.35rem,2vw,1.6rem)] text-ink-soft' : 'text-[clamp(1.75rem,3vw,2.4rem)]',
            // Half strength still reads as "not yet" while passing contrast for large text.
            !open && !done && 'text-ink/70', // 4.6:1 on ivory; /50 fails on the lighter green ink
          )}
        >
          {title}
        </h2>
        {closed && (
          <>
            <p className="mt-1.5 col-start-2 text-meta">{value}</p>
            <button
              type="button"
              onClick={onEdit}
              className={cn(textLinkClass, 'py-2 col-start-3 row-span-2 row-start-1 self-center text-small')}
            >
              Change<span className="sr-only"> {subject}</span>
            </button>
          </>
        )}
      </div>
      <div className={cn(styles.body, open && styles.open)} inert={!open}>
        <div className={styles.inner}>
          <div data-step-body className="pb-10 sm:pl-15">
            {children}
          </div>
        </div>
      </div>
    </section>
  )
}
