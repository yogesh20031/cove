import type { Metadata, Viewport } from 'next'
import { Cormorant_Garamond, Manrope } from 'next/font/google'
import { SkipLink } from '@/components/layout/SkipLink'
import { RevealController } from '@/components/motion/RevealController'
import { env } from '@/env'
import { cn } from '@/lib/cn'
import './globals.css'

const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['500', '600'],
  variable: '--font-cormorant',
})
const manrope = Manrope({ subsets: ['latin'], variable: '--font-manrope' })

export const metadata: Metadata = {
  metadataBase: new URL(env.SITE_URL),
  twitter: { card: 'summary_large_image' },
  title: {
    default: 'Bharosa Dental Care · Private dental studio in Bondi Beach',
    template: '%s · Bharosa Dental Care, Bondi Beach',
  },
}

export const viewport: Viewport = { themeColor: '#193f36' }

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-AU" className={cn(cormorant.variable, manrope.variable)} data-scroll-behavior="smooth">
      <body>
        <SkipLink />
        {children}
        <RevealController />
      </body>
    </html>
  )
}
