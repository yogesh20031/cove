import { ChatIcon } from '@/components/icons/ChatIcon'
import { PhoneIcon } from '@/components/icons/PhoneIcon'
import { ExternalLink } from '@/components/ui/ExternalLink'
import { PRACTICE } from '@/content/practice'

const button =
  'gap-2 inline-flex min-h-11 items-center border border-rule px-4.5 text-small font-semibold transition-colors hover:border-gold'

export function ContactButtons() {
  return (
    <div className="gap-3 flex flex-wrap">
      <a href={PRACTICE.phone.href} className={button}>
        <PhoneIcon className="text-gold-text" />
        {PRACTICE.phone.display}
      </a>
      <ExternalLink href={PRACTICE.whatsapp} className={button}>
        <ChatIcon className="text-gold-text" />
        WhatsApp us
      </ExternalLink>
    </div>
  )
}
