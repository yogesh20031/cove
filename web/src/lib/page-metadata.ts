import type { Metadata, Route } from 'next'
import type { SeoEntry } from '@/content/seo'

export function pageMetadata<T extends string>(path: Route<T>, { title, description }: SeoEntry): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { title, description, url: path, siteName: 'Cove Dental', locale: 'en_AU', type: 'website' },
  }
}
