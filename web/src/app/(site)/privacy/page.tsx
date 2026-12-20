import { LegalDocument } from '@/components/legal/LegalDocument'
import { PRIVACY } from '@/content/legal'
import { SEO } from '@/content/seo'
import { pageMetadata } from '@/lib/page-metadata'

export const metadata = pageMetadata('/privacy', SEO.privacy)

export default function PrivacyPage() {
  return <LegalDocument page={PRIVACY} />
}
