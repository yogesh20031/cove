import type { ReactNode } from 'react'
import { cn } from '@/lib/cn'

type PhotoTagProps = {
  meta?: ReactNode
  icon?: ReactNode
  children: ReactNode
  className?: string
}

// Solid, never a gradient: photos vary from dark to near white and the label has to read on all of them.
export function PhotoTag({ meta, icon, children, className }: PhotoTagProps) {
  return (
    <figcaption
      className={cn(
        'gap-3.5 absolute bottom-5 left-5 flex items-baseline bg-forest px-3.75 py-2.5 text-label font-semibold text-on-forest',
        className,
      )}
    >
      {icon && <span className="self-center text-gold [&_svg]:size-4">{icon}</span>}
      {meta && <span className="font-normal tabular-nums text-on-forest-soft">{meta}</span>}
      {children}
    </figcaption>
  )
}
