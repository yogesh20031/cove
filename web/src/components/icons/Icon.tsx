import type { ReactNode } from 'react'
import { cn } from '@/lib/cn'

export type IconProps = { className?: string }

// Icons are decorative: the accessible name belongs to the link or button around them.
export function Icon({ className, children }: IconProps & { children: ReactNode }) {
  return (
    <svg
      className={cn('size-icon shrink-0', className)}
      viewBox="0 0 24 24"
      aria-hidden="true"
      focusable="false"
    >
      {children}
    </svg>
  )
}
