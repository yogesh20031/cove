import { cn } from '@/lib/cn'

export type ButtonStyle = {
  variant?: 'gold' | 'navy' | 'outline-navy'
  size?: 'md' | 'sm'
  block?: boolean
  className?: string
}

const variants = {
  gold: 'shine bg-gold text-navy hover:bg-gold-soft',
  navy: 'bg-navy text-on-navy hover:bg-navy-hover [&_svg]:text-gold',
  'outline-navy': 'border-navy-line text-on-navy hover:border-gold [&_svg]:text-gold',
} as const

const sizes = {
  md: 'min-h-13 px-7 text-meta',
  sm: 'min-h-11 px-5 text-sm',
} as const

export function buttonClass({ variant = 'gold', size = 'md', block = false, className }: ButtonStyle = {}) {
  return cn(
    'gap-2.5 inline-flex items-center justify-center border border-transparent font-semibold leading-none tracking-button transition-[background-color,border-color,color,translate] duration-250 ease-out',
    'active:translate-y-px disabled:cursor-progress disabled:opacity-60',
    '[&_svg]:transition-transform [&_svg]:duration-250 [&:hover_svg]:-translate-y-0.5 [&:hover_svg]:translate-x-0.5',
    sizes[size],
    variants[variant],
    block && 'w-full',
    className,
  )
}
