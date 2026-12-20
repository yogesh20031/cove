import Link from 'next/link'
import type { NavItem } from '@/content/navigation'

type NavLinkProps = {
  item: NavItem
  pathname: string
  className?: string
  onClick?: () => void
}

export function NavLink({ item, pathname, className, onClick }: NavLinkProps) {
  const current = pathname === item.href || pathname.startsWith(`${item.href}/`)
  return (
    <Link
      href={item.href}
      aria-current={current ? 'page' : undefined}
      className={className}
      onClick={onClick}
    >
      {item.label}
    </Link>
  )
}
