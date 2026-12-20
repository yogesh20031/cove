// JSON-LD for search engines. Reviews and ratings are deliberately never marked up (Ahpra).
import 'server-only'
import { DENTIST } from '@/content/dentist'
import { PHOTOS } from '@/content/images'
import { PRACTICE } from '@/content/practice'
import { env } from '@/env'

const DAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday']

const absolute = (path: string) => new URL(path, env.SITE_URL).toString()

const address = () => ({
  '@type': 'PostalAddress',
  streetAddress: PRACTICE.address.line1,
  addressLocality: PRACTICE.address.suburb,
  addressRegion: PRACTICE.address.state,
  postalCode: PRACTICE.address.postcode,
  addressCountry: 'AU',
})

export function dentistSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Dentist',
    name: PRACTICE.name,
    url: absolute('/'),
    telephone: PRACTICE.phone.href.replace('tel:', ''),
    email: PRACTICE.email,
    address: address(),
    image: absolute(PHOTOS.bondi.src.src),
    priceRange: '$$$',
    openingHoursSpecification: PRACTICE.hours.flatMap((row) =>
      row.open
        ? [
            {
              '@type': 'OpeningHoursSpecification',
              dayOfWeek: row.days.map((day) => DAYS[day]),
              opens: row.open,
              closes: row.close,
            },
          ]
        : [],
    ),
  }
}

export function personSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: DENTIST.name,
    jobTitle: 'Dentist',
    worksFor: { '@type': 'Dentist', name: PRACTICE.name, address: address() },
    memberOf: DENTIST.memberships.split(', ').map((name) => ({ '@type': 'Organization', name })),
    image: absolute(PHOTOS.dentist.src.src),
  }
}

export function breadcrumbSchema(items: readonly { name: string; path: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map(({ name, path }, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name,
      item: absolute(path),
    })),
  }
}
