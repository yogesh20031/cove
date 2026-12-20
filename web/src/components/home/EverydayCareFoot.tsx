import { TextLink } from '@/components/ui/TextLink'
import { PRACTICE } from '@/content/practice'

export function EverydayCareFoot() {
  return (
    <div className="gap-x-8 gap-y-4 mt-8 flex flex-wrap items-center justify-between text-meta text-ink-soft">
      <p className="max-w-152">
        Check-ups, hygiene and children’s dentistry are available too. For fillings or anything else, call{' '}
        <a href={PRACTICE.phone.href} className="font-semibold text-ink underline underline-offset-3">
          {PRACTICE.phone.display}
        </a>
        .
      </p>
      <div className="gap-x-8 gap-y-3 flex flex-wrap">
        <TextLink href="/book?visit=checkup">Book a check-up</TextLink>
        <TextLink href="/everyday-care#fees">Everyday care fees</TextLink>
      </div>
    </div>
  )
}
