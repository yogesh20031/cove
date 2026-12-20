import type { MetadataRoute } from 'next'
import { env } from '@/env'

// Only the real site is indexed: previews and local builds stay out of search results.
export default function robots(): MetadataRoute.Robots {
  if (env.VERCEL_ENV !== 'production') return { rules: { userAgent: '*', disallow: '/' } }
  return { rules: { userAgent: '*', allow: '/' }, sitemap: new URL('/sitemap.xml', env.SITE_URL).toString() }
}
