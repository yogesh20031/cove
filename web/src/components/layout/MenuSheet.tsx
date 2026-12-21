import type { Ref } from 'react'
import { PhoneIcon } from '@/components/icons/PhoneIcon'
import { ButtonLink } from '@/components/ui/ButtonLink'
import { MENU_NAV } from '@/content/navigation'
import { PRACTICE } from '@/content/practice'
import { NavLink } from './NavLink'

type MenuSheetProps = {
  id: string
  ref: Ref<HTMLDivElement>
  pathname: string
  open: boolean
  onNavigate: () => void
}

export function MenuSheet({ id, ref, pathname, open, onNavigate }: MenuSheetProps) {
  return (
    <div
      ref={ref}
      id={id}
      hidden={!open}
      className="gap-10 fixed inset-x-0 top-header bottom-0 z-49 flex flex-col justify-between overflow-y-auto border-t border-forest-line bg-forest px-gutter pt-8 pb-[calc(2rem+env(safe-area-inset-bottom))] xl:hidden"
    >
      <nav aria-label="Menu" className="grid">
        {MENU_NAV.map((item) => (
          <NavLink
            key={item.href}
            item={item}
            pathname={pathname}
            onClick={onNavigate}
            className="serif border-b border-forest-line py-3.5 text-title aria-[current=page]:text-gold"
          />
        ))}
      </nav>
      <div className="gap-5 grid" onClick={onNavigate}>
        <ButtonLink href="/book" block>
          Book an appointment
        </ButtonLink>
        <a
          href={PRACTICE.phone.href}
          className="gap-2 inline-flex items-center font-semibold text-on-forest-label"
        >
          <PhoneIcon className="text-gold" />
          Dental emergency? {PRACTICE.phone.display}
        </a>
      </div>
    </div>
  )
}
