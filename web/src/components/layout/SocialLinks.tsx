import { ChatIcon } from '@/components/icons/ChatIcon'
import { FacebookIcon } from '@/components/icons/FacebookIcon'
import { InstagramIcon } from '@/components/icons/InstagramIcon'
import { SOCIALS, type Social } from '@/content/socials'
import styles from './FooterLight.module.css'

const ICONS: Record<Social['id'], typeof ChatIcon> = {
  instagram: InstagramIcon,
  facebook: FacebookIcon,
  whatsapp: ChatIcon,
}

export function SocialLinks() {
  return (
    <ul className="gap-3 flex" aria-label="Bharosa Dental Care elsewhere">
      {SOCIALS.map(({ id, label, url }) => {
        if (!url) return null
        const Icon = ICONS[id]
        return (
          <li key={id} data-rise>
            <a
              href={url}
              target="_blank"
              rel="noopener"
              aria-label={`${label} (opens in a new tab)`}
              className={styles.social}
            >
              <Icon className="size-4.5" />
              <span aria-hidden="true" className={styles.tip}>
                {label}
              </span>
            </a>
          </li>
        )
      })}
    </ul>
  )
}
