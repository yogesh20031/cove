import { SiteShell } from '@/components/layout/SiteShell'

export default function InnerLayout({ children }: { children: React.ReactNode }) {
  return <SiteShell>{children}</SiteShell>
}
