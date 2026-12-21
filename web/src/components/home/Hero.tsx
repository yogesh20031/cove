import Image from 'next/image'
import Link from 'next/link'
import { Suspense } from 'react'
import { ButtonLink } from '@/components/ui/ButtonLink'
import { PHOTOS } from '@/content/images'
import { cn } from '@/lib/cn'
import styles from './Hero.module.css'
import { HeroPanel } from './HeroPanel'
import { HeroPanelSkeleton } from './HeroPanelSkeleton'
import { HeroVideo } from './HeroVideo'

export function Hero() {
  return (
    <section
      id="hero"
      data-hero
      data-tone="forest"
      aria-labelledby="hero-title"
      className={cn(styles.hero, 'relative isolate overflow-hidden bg-forest text-on-forest')}
    >
      <HeroVideo poster={PHOTOS.heroPoster.src.src} />
      <div className={cn(styles.copy, 'px-gutter pt-11 pb-10')}>
        <h1 id="hero-title" className="serif text-display tracking-[-0.02em]">
          <span className="intro-line block overflow-hidden pb-[0.08em]">
            <span className="block">The art of</span>
          </span>{' '}
          <span className="intro-line block overflow-hidden pb-[0.08em]">
            <span className="block">a natural smile.</span>
          </span>
        </h1>
        <p className="mt-6 mb-9 max-w-136 intro-lede text-lede text-on-forest-soft">
          Cosmetic and general dentistry by the water in Bondi. Veneers, implants, Invisalign and gentle
          everyday care, planned around your face and your pace by Dr&nbsp;Prerana&nbsp;Shrestha.
        </p>
        <div className="gap-x-8 gap-y-4 flex flex-wrap items-center intro-actions">
          <ButtonLink href="/book">Book an appointment</ButtonLink>
          <Link
            href="/treatments"
            className="border-b border-gold py-2 text-meta font-semibold transition-colors hover:text-gold"
          >
            Explore treatments
          </Link>
        </div>
      </div>
      <div className={styles.portrait}>
        <Image
          src={PHOTOS.heroSmile.src}
          alt={PHOTOS.heroSmile.alt}
          fill
          sizes="(min-width: 60rem) 44vw, 100vw"
          placeholder="blur"
          loading="eager"
          fetchPriority="high"
        />
      </div>
      <aside aria-labelledby="hero-panel-title" className={cn(styles.panel, 'intro-panel')}>
        <Suspense fallback={<HeroPanelSkeleton />}>
          <HeroPanel />
        </Suspense>
      </aside>
    </section>
  )
}
