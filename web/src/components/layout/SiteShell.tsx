import type { ReactNode } from 'react'
import { MobileBar } from './MobileBar'
import { SiteFooter } from './SiteFooter'
import { SiteHeader, type HeaderVariant } from './SiteHeader'

type SiteShellProps = {
  header?: HeaderVariant
  /** The booking page has its own bar. */
  mobileBar?: boolean
  children: ReactNode
}

export function SiteShell({ header = 'solid', mobileBar = true, children }: SiteShellProps) {
  return (
    <>
      <SiteHeader variant={header} />
      <main id="main">{children}</main>
      <SiteFooter />
      {mobileBar && <MobileBar />}
    </>
  )
}
