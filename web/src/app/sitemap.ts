import type { MetadataRoute, Route } from 'next'
import { TREATMENTS } from '@/content/treatments'
import { env } from '@/env'

const PAGES: readonly Route[] = [
  '/',
  '/treatments',
  '/everyday-care',
  '/emergency',
  '/our-dentist',
  '/the-experience',
  '/fees',
  '/questions',
  '/visit',
  '/book',
  '/privacy',
  '/accessibility',
]

const builtAt = new Date()

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [...PAGES, ...TREATMENTS.map((treatment) => `/treatments/${treatment.slug}`)]
  return paths.map((path) => ({ url: new URL(path, env.SITE_URL).toString(), lastModified: builtAt }))
}
