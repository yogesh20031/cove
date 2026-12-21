import type { Metadata } from 'next'
import { SiteShell } from '@/components/layout/SiteShell'
import { ButtonLink } from '@/components/ui/ButtonLink'
import { PageIntro } from '@/components/ui/PageIntro'
import { TextLink } from '@/components/ui/TextLink'
import { PRACTICE } from '@/content/practice'

export const metadata: Metadata = { title: 'Page not found' }

export default function NotFound() {
  return (
    <SiteShell>
      <PageIntro
        title="We couldn’t find that page."
        lede={`The address may have changed. Try one of these, or call us on ${PRACTICE.phone.display}.`}
      >
        <ButtonLink href="/">Back to home</ButtonLink>
        <TextLink href="/treatments">Treatments</TextLink>
        <TextLink href="/book">Book an appointment</TextLink>
      </PageIntro>
    </SiteShell>
  )
}
