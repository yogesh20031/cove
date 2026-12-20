import { LegalDocument } from '@/components/legal/LegalDocument'
import { ACCESSIBILITY } from '@/content/legal'
import { SEO } from '@/content/seo'
import { pageMetadata } from '@/lib/page-metadata'

export const metadata = pageMetadata('/accessibility', SEO.accessibility)

export default function AccessibilityPage() {
  return <LegalDocument page={ACCESSIBILITY} />
}
