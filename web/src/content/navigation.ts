import type { Route } from 'next'

export type NavItem = { label: string; href: Route }

export const PRIMARY_NAV: readonly NavItem[] = [
  { label: 'Treatments', href: '/treatments' },
  { label: 'Our dentist', href: '/our-dentist' },
  { label: 'The experience', href: '/the-experience' },
  { label: 'Fees & funds', href: '/fees' },
  { label: 'Visit us', href: '/visit' },
]

export const MENU_NAV: readonly NavItem[] = [
  { label: 'Treatments', href: '/treatments' },
  { label: 'Everyday care', href: '/everyday-care' },
  { label: 'Our dentist', href: '/our-dentist' },
  { label: 'The experience', href: '/the-experience' },
  { label: 'Fees & funds', href: '/fees' },
  { label: 'Questions', href: '/questions' },
  { label: 'Visit us', href: '/visit' },
  { label: 'Emergency', href: '/emergency' },
]

export const FOOTER_STUDIO: readonly NavItem[] = [
  { label: 'Treatments', href: '/treatments' },
  { label: 'Everyday care', href: '/everyday-care' },
  { label: 'Our dentist', href: '/our-dentist' },
  { label: 'The experience', href: '/the-experience' },
  { label: 'Fees & funds', href: '/fees' },
  { label: 'Questions', href: '/questions' },
  { label: 'Emergency', href: '/emergency' },
]
