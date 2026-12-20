import type { Route } from 'next'
import Link from 'next/link'
import type { ReactNode } from 'react'
import { ChevronIcon } from '@/components/icons/ChevronIcon'
import { cn } from '@/lib/cn'
import { toneClass, type Tone } from './Section'

type PageIntroProps<T extends string> = {
  title: string
  lede?: ReactNode
  back?: { href: Route<T>; label: string }
  tone?: Tone
  aside?: ReactNode
  children?: ReactNode
  className?: string
}

export function PageIntro<T extends string>({
  title,
  lede,
  back,
  tone = 'ivory',
  aside,
  children,
  className,
}: PageIntroProps<T>) {
  return (
    <div data-tone={tone} className={cn('pt-page-top pb-16', toneClass[tone], className)}>
      <div
        className={cn(
          'wrap',
          aside && 'gap-12 grid lg:grid-cols-[minmax(0,1.3fr)_minmax(0,0.7fr)] lg:items-center',
        )}
      >
        <div>
          {back && (
            <Link
              href={back.href}
              className="mb-8 gap-1.5 inline-flex items-center text-small font-semibold text-ink-soft hover:text-ink"
            >
              <ChevronIcon />
              {back.label}
            </Link>
          )}
          <h1 className="serif text-page-title intro-line">
            <span>{title}</span>
          </h1>
          {lede && <p className="mt-5 max-w-144 intro-lede text-large text-ink-soft">{lede}</p>}
          {children && (
            <div className="mt-8 gap-x-8 gap-y-4 flex flex-wrap items-center intro-actions">{children}</div>
          )}
        </div>
        {aside}
      </div>
    </div>
  )
}
