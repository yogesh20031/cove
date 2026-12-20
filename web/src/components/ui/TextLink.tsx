import type { Route } from 'next'
import Link from 'next/link'
import type { ReactNode } from 'react'
import { ArrowIcon } from '@/components/icons/ArrowIcon'
import { cn } from '@/lib/cn'

type TextLinkProps<T extends string> = {
  href: Route<T>
  children: ReactNode
  className?: string
}

export const textLinkClass =
  'gap-2 link-underline inline-flex items-center text-meta font-semibold text-gold-text'

export function TextLink<T extends string>({ href, children, className }: TextLinkProps<T>) {
  return (
    <Link href={href} className={cn(textLinkClass, className)}>
      {children}
      <ArrowIcon />
    </Link>
  )
}
