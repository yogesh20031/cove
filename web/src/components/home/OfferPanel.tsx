import { ButtonLink } from '@/components/ui/ButtonLink'
import { PRACTICE } from '@/content/practice'
import { PanelShell } from './PanelShell'

export function OfferPanel() {
  return (
    <PanelShell title="Request a time">
      <ButtonLink href="/book" block>
        Request a time
      </ButtonLink>
      <p className="mt-4 text-label text-on-forest-soft">
        Or call{' '}
        <a href={PRACTICE.phone.href} className="link-underline font-semibold text-on-forest">
          {PRACTICE.phone.display}
        </a>
      </p>
    </PanelShell>
  )
}
