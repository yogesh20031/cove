import Link from 'next/link'
import { ChatIcon } from '@/components/icons/ChatIcon'
import { PhoneIcon } from '@/components/icons/PhoneIcon'
import { PRACTICE } from '@/content/practice'

const cell = 'grid min-h-14 place-items-center border-l border-forest-line text-gold [&_svg]:size-5.5'

export function MobileBar() {
  return (
    <nav
      aria-label="Quick contact"
      className="fixed inset-x-0 bottom-0 z-60 grid grid-cols-[1fr_3.5rem_3.5rem] border-t border-forest-line bg-forest pb-[env(safe-area-inset-bottom)] md:hidden [.menu-open_&]:hidden"
    >
      <Link
        href="/book"
        className="grid min-h-14 place-items-center bg-gold text-meta font-semibold text-forest"
      >
        Book an appointment
      </Link>
      <a
        href={PRACTICE.whatsapp}
        target="_blank"
        rel="noopener"
        aria-label="WhatsApp Bharosa Dental Care"
        className={cell}
      >
        <ChatIcon />
      </a>
      <a
        href={PRACTICE.phone.href}
        aria-label={`Call Bharosa Dental Care on ${PRACTICE.phone.display}`}
        className={cell}
      >
        <PhoneIcon />
      </a>
    </nav>
  )
}
