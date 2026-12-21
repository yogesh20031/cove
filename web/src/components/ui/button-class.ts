import { cn } from '@/lib/cn'

export type ButtonStyle = {
  variant?: 'gold' | 'forest' | 'outline-forest'
  size?: 'md' | 'sm'
  block?: boolean
  className?: string
}

const variants = {
  gold: 'shine bg-gold text-forest hover:bg-gold-soft',
  forest: 'bg-forest text-on-forest hover:bg-forest-hover [&_svg]:text-gold',
  'outline-forest': 'border-forest-line text-on-forest hover:border-gold [&_svg]:text-gold',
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
