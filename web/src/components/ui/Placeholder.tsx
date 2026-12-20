import type { ReactNode } from 'react'
import { isProduction } from '@/lib/is-production'
import { cn } from '@/lib/cn'

// Notes that flag stand-in content. Never rendered in production, where launch.test.ts guards the content itself.
export function Placeholder({ children, className }: { children: ReactNode; className?: string }) {
  if (isProduction) return null
  return <p className={cn('text-caption text-ink-soft', className)}>{children}</p>
}
