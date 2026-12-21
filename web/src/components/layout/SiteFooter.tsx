import { FOOTER_STUDIO } from '@/content/navigation'
import { PRACTICE } from '@/content/practice'
import { DENTIST } from '@/content/dentist'
import { shortTime } from '@/content/format'
import { cn } from '@/lib/cn'
import { CopyrightYear } from './CopyrightYear'
import { FooterLight } from './FooterLight'
import styles from './FooterLight.module.css'
import { FooterLinkList, type FooterItem } from './FooterLinkList'
import { SocialLinks } from './SocialLinks'

const label = cn(styles.label, 'text-label font-semibold text-on-forest-label')

const studio: readonly FooterItem[] = FOOTER_STUDIO.map((item) => ({ ...item, internal: true }))

const contact: readonly FooterItem[] = [
  { label: PRACTICE.phone.display, href: PRACTICE.phone.href, internal: false },
  { label: PRACTICE.email, href: `mailto:${PRACTICE.email}`, internal: false },
  { label: 'Book an appointment', href: '/book', internal: true },
  { label: 'Privacy policy', href: '/privacy', internal: true },
  { label: 'Accessibility', href: '/accessibility', internal: true },
]

const hours = PRACTICE.hours.flatMap((row) =>
  row.open ? [`${row.label} ${shortTime(row.open)} – ${shortTime(row.close)}`] : [],
)

export function SiteFooter() {
  const { line1, suburb, state, postcode } = PRACTICE.address
  return (
    <FooterLight>
      <div className="wrap gap-x-8 gap-y-12 relative z-2 grid grid-cols-2 lg:grid-cols-[minmax(0,1.5fr)_repeat(3,minmax(0,1fr))] lg:gap-[clamp(2rem,4vw,4rem)]">
        <div className="col-span-2 lg:col-span-1">
          <p className={label} data-label>
            © <CopyrightYear /> {PRACTICE.name}
          </p>
          <SocialLinks />
          <p data-rise className="mt-6 max-w-88 text-meta text-on-forest-soft">
            {PRACTICE.tagline}
          </p>
          <p data-rise className="mt-2 text-caption text-on-forest-soft">
            {DENTIST.name}, general dentist, AHPRA {PRACTICE.ahpra}
          </p>
        </div>
        <nav aria-labelledby="footer-studio">
          <p className={label} id="footer-studio" data-label>
            Studio
          </p>
          <FooterLinkList items={studio} />
        </nav>
        <div>
          <p className={label} data-label>
            Visit
          </p>
          <ul className="text-on-forest-soft">
            <li data-rise className="py-1.5">
              {line1}
              <br />
              {suburb} {state} {postcode}
            </li>
            <li data-rise className="py-1.5">
              {hours.map((line) => (
                <span key={line} className="block">
                  {line}
                </span>
              ))}
            </li>
          </ul>
        </div>
        <div className="col-span-2 lg:col-span-1">
          <p className={label} data-label>
            Contact
          </p>
          <FooterLinkList items={contact} />
        </div>
      </div>
    </FooterLight>
  )
}
