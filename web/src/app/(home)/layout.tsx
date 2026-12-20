import { SiteShell } from '@/components/layout/SiteShell'

// Only the home page has a hero, so only it gets the see-through header.
export default function HomeLayout({ children }: { children: React.ReactNode }) {
  return <SiteShell header="overlay">{children}</SiteShell>
}
