import type { Route } from 'next'
import Link from 'next/link'
import { ArrowIcon } from '@/components/icons/ArrowIcon'
import { cn } from '@/lib/cn'
import styles from './FooterLight.module.css'

export type FooterItem = { label: string } & (
  { internal: true; href: Route } | { internal: false; href: string }
)

export function FooterLinkList({ items }: { items: readonly FooterItem[] }) {
  const className = cn(styles.link, 'text-on-forest-soft hover:text-on-forest focus-visible:text-on-forest')
  return (
    <ul className="grid text-meta">
      {items.map((item) => (
        <li key={item.href} data-rise>
          {item.internal ? (
            <Link href={item.href} className={className}>
              <span>{item.label}</span>
              <ArrowIcon />
            </Link>
          ) : (
            <a href={item.href} className={className}>
              <span>{item.label}</span>
              <ArrowIcon />
            </a>
          )}
        </li>
      ))}
    </ul>
  )
}
