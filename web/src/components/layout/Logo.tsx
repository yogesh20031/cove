import Link from 'next/link'
import { PRACTICE } from '@/content/practice'

export function Logo() {
  return (
    <Link
      href="/"
      aria-label={`${PRACTICE.name}, home`}
      className="serif gap-1.5 inline-flex items-baseline text-[1.85rem] leading-none"
    >
      <span
        aria-hidden="true"
        className="size-2.75 -rotate-45 self-center rounded-[50%_50%_50%_0] border border-gold"
      />
      {PRACTICE.shortName}{' '}
      <span className="font-sans text-micro font-semibold tracking-[0.24em] text-gold uppercase">
        Dental Care
      </span>
    </Link>
  )
}
