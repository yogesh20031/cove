import type { ComponentPropsWithoutRef } from 'react'

type ExternalLinkProps = ComponentPropsWithoutRef<'a'> & { href: string }

// Opens in a new tab and says so to screen readers.
export function ExternalLink({ children, ...props }: ExternalLinkProps) {
  return (
    <a target="_blank" rel="noopener" {...props}>
      {children}
      <span className="sr-only"> (opens in a new tab)</span>
    </a>
  )
}
