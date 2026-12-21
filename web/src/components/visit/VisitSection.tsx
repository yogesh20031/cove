import Image from 'next/image'
import { loadEarly } from '@/lib/image-loading'
import { BookingCta } from '@/components/cta/BookingCta'
import { PinIcon } from '@/components/icons/PinIcon'
import { PhotoTag } from '@/components/ui/PhotoTag'
import reveal from '@/components/ui/reveal.module.css'
import { Section } from '@/components/ui/Section'
import { PHOTOS } from '@/content/images'
import { cn } from '@/lib/cn'
import { VisitInfo } from './VisitInfo'

// Call to action beside the Bondi photo (two blocks of similar weight), then the practical details in a row.
export function VisitSection() {
  return (
    <Section tone="forest" aria-labelledby="visit-title">
      <div className="wrap">
        <div className="gap-20 grid xl:grid-cols-2 xl:items-center xl:gap-[clamp(4rem,7vw,7rem)]">
          <BookingCta id="visit-title" />
          <figure data-reveal className={cn(reveal.zoom, 'relative overflow-hidden')}>
            <Image
              src={PHOTOS.bondi.src}
              alt={PHOTOS.bondi.alt}
              sizes="(min-width: 70rem) 50vw, 100vw"
              placeholder="blur"
              {...loadEarly}
              className="aspect-[4/3] h-auto w-full object-cover object-[50%_60%]"
            />
            <PhotoTag icon={<PinIcon />}>Two minutes’ walk from Bondi Icebergs</PhotoTag>
          </figure>
        </div>
        <div className="mt-section-head">
          <VisitInfo />
        </div>
      </div>
    </Section>
  )
}
