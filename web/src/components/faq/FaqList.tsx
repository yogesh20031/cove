import type { Faq } from '@/content/faqs'
import { FaqItem } from './FaqItem'

type FaqListProps = {
  faqs: readonly Pick<Faq, 'id' | 'question' | 'answer'>[]
  /** Questions sharing a group close each other. */
  group: string
}

export function FaqList({ faqs, group }: FaqListProps) {
  return (
    <div data-reveal-group className="border-t border-rule">
      {faqs.map((faq) => (
        <FaqItem key={faq.id} faq={faq} group={group} />
      ))}
    </div>
  )
}
