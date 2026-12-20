import type { Route } from 'next'
import Link from 'next/link'
import type { ReactNode } from 'react'
import { ArrowIcon } from '@/components/icons/ArrowIcon'
import { buttonClass, type ButtonStyle } from './button-class'

type ButtonLinkProps<T extends string> = ButtonStyle & {
  href: Route<T>
  arrow?: boolean
  children: ReactNode
}

export function ButtonLink<T extends string>({ href, arrow = true, children, ...style }: ButtonLinkProps<T>) {
  return (
    <Link href={href} className={buttonClass(style)}>
      {children}
      {arrow && <ArrowIcon />}
    </Link>
  )
}
