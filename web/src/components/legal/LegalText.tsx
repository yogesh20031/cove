import { ExternalLink } from '@/components/ui/ExternalLink'
import type { TextPart } from '@/content/legal'

const link = 'font-semibold text-ink underline underline-offset-3'

export function LegalText({ parts }: { parts: readonly TextPart[] }) {
  return parts.map((part, index) => {
    if (typeof part === 'string') return part
    return part.external ? (
      <ExternalLink key={index} href={part.href} className={link}>
        {part.label}
      </ExternalLink>
    ) : (
      <a key={index} href={part.href} className={link}>
        {part.label}
      </a>
    )
  })
}
