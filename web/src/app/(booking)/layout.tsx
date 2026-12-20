import { SiteShell } from '@/components/layout/SiteShell'

export default function BookingLayout({ children }: { children: React.ReactNode }) {
  // Below the two-column layout the booking bar is fixed to the bottom: leave room for it under the footer.
  return (
    <div className="max-lg:[&_footer]:pb-28">
      <SiteShell mobileBar={false}>{children}</SiteShell>
    </div>
  )
}
