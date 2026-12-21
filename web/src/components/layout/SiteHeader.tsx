'use client'

import { usePathname } from 'next/navigation'
import { useEffect, useId, useRef, useState } from 'react'
import { PhoneIcon } from '@/components/icons/PhoneIcon'
import { ButtonLink } from '@/components/ui/ButtonLink'
import { PRIMARY_NAV } from '@/content/navigation'
import { PRACTICE } from '@/content/practice'
import { useHeroPassed } from '@/hooks/useHeroPassed'
import { cn } from '@/lib/cn'
import { HeaderProgress } from './HeaderProgress'
import { Logo } from './Logo'
import { MenuSheet } from './MenuSheet'
import { NavLink } from './NavLink'

export type HeaderVariant = 'overlay' | 'solid'

const DESKTOP = '(min-width: 70rem)'

export function SiteHeader({ variant }: { variant: HeaderVariant }) {
  const pathname = usePathname()
  // Remembering where the menu was opened means any navigation closes it, with nothing to keep in sync.
  const [openedOn, setOpenedOn] = useState<string | null>(null)
  const open = openedOn === pathname
  const heroPassed = useHeroPassed(variant === 'overlay')
  const solid = variant === 'solid' || heroPassed || open
  const toggleRef = useRef<HTMLButtonElement>(null)
  const sheetRef = useRef<HTMLDivElement>(null)
  const sheetId = useId()
  const close = () => setOpenedOn(null)

  useEffect(() => {
    if (!open) return
    document.body.classList.add('menu-open')
    sheetRef.current?.querySelector('a')?.focus()
    const desktop = window.matchMedia(DESKTOP)
    const onWide = () => desktop.matches && setOpenedOn(null)
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return
      setOpenedOn(null)
      toggleRef.current?.focus()
    }
    desktop.addEventListener('change', onWide)
    document.addEventListener('keydown', onKey)
    return () => {
      document.body.classList.remove('menu-open')
      desktop.removeEventListener('change', onWide)
      document.removeEventListener('keydown', onKey)
      setOpenedOn(null)
    }
  }, [open])

  return (
    <header
      data-tone="forest"
      className={cn(
        'fixed inset-x-0 top-0 z-50 text-on-forest transition-[background-color,box-shadow] duration-400 ease-out',
        solid
          ? 'bg-forest shadow-[0_1px_0_var(--color-forest-line)]'
          : 'bg-linear-to-b from-forest-deep/92 via-forest-deep/70 via-60% to-forest-deep/0',
      )}
    >
      <HeaderProgress visible={solid} />
      <div
        className={cn('wrap-wide gap-8 flex h-header items-center', variant === 'overlay' && 'intro-header')}
      >
        <Logo />
        <nav aria-label="Main" className="gap-8 ml-auto hidden text-small xl:flex">
          {PRIMARY_NAV.map((item) => (
            <NavLink
              key={item.href}
              item={item}
              pathname={pathname}
              className="border-b border-transparent py-1 text-on-forest-soft transition-colors hover:text-on-forest aria-[current=page]:border-gold aria-[current=page]:text-on-forest"
            />
          ))}
        </nav>
        <div className="gap-6 ml-auto flex items-center xl:ml-0">
          <a href={PRACTICE.phone.href} className="hidden text-right leading-tight md:block">
            <span className="block text-micro text-on-forest-label">Dental emergency?</span>
            <span className="gap-1.5 inline-flex items-center text-small font-semibold">
              <PhoneIcon />
              {PRACTICE.phone.display}
            </span>
          </a>
          <ButtonLink href="/book" size="sm" arrow={false} className="hidden md:inline-flex">
            Book an appointment
          </ButtonLink>
          <button
            ref={toggleRef}
            type="button"
            aria-expanded={open}
            aria-controls={sheetId}
            onClick={() => setOpenedOn(open ? null : pathname)}
            className="group gap-2.5 inline-flex min-h-11 items-center px-1 text-small font-semibold xl:hidden"
          >
            <span aria-hidden="true" className="relative block h-2 w-5">
              <span className="absolute top-0 left-0 h-px w-full bg-current transition-transform duration-300 ease-out group-aria-expanded:translate-y-1 group-aria-expanded:rotate-45" />
              <span className="absolute bottom-0 left-0 h-px w-full bg-current transition-transform duration-300 ease-out group-aria-expanded:-translate-y-[3px] group-aria-expanded:-rotate-45" />
            </span>
            {open ? 'Close' : 'Menu'}
          </button>
        </div>
      </div>
      <MenuSheet id={sheetId} ref={sheetRef} pathname={pathname} open={open} onNavigate={close} />
    </header>
  )
}
