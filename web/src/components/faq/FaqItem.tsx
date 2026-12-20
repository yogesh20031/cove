import { PlusIcon } from '@/components/icons/PlusIcon'
import type { Faq } from '@/content/faqs'
import styles from './FaqItem.module.css'

export function FaqItem({ faq, group }: { faq: Pick<Faq, 'question' | 'answer'>; group: string }) {
  return (
    <details name={group} className={styles.item}>
      <summary className="serif gap-6 group flex cursor-pointer list-none items-center justify-between py-6 text-price">
        <span className="group-hover:text-ink-soft">{faq.question}</span>
        <PlusIcon className="size-5.5 text-gold-text" />
      </summary>
      <p className="max-w-160 pb-7 text-ink-soft">{faq.answer}</p>
    </details>
  )
}
