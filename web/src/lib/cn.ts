import { clsx, type ClassValue } from 'clsx'
import { extendTailwindMerge } from 'tailwind-merge'

// Teach tailwind-merge the custom scales, or it reads `text-display` as a colour and drops it next to `text-ink`.
const merge = extendTailwindMerge({
  extend: {
    theme: {
      text: [
        'micro',
        'caption',
        'label',
        'small',
        'meta',
        'lead',
        'large',
        'lede',
        'price',
        'title',
        'tx',
        'quote',
        'headline',
        'visit',
        'page-title',
        'display',
      ],
      spacing: ['gutter', 'section', 'section-head', 'header', 'page-top', 'icon'],
      container: ['wrap', 'wrap-wide'],
    },
  },
})

export function cn(...inputs: ClassValue[]) {
  return merge(clsx(inputs))
}
