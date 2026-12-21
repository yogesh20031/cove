import Image from 'next/image'
import { loadEarly } from '@/lib/image-loading'
import reveal from '@/components/ui/reveal.module.css'
import { PHOTOS } from '@/content/images'
import { cn } from '@/lib/cn'

// `translate` and `scale` separately: the parallax offset must not be animated by the curtain's transition.
const image =
  'aspect-[3/4] h-auto w-full translate-y-(--parallax,0px) scale-114 object-cover will-change-transform'

export function ExperiencePhotos() {
  return (
    <div className="relative grid grid-cols-12">
      <figure data-reveal className={cn(reveal.curtain, 'col-start-1 col-end-9 row-start-1 overflow-hidden')}>
        <Image
          src={PHOTOS.experienceDawn.src}
          alt={PHOTOS.experienceDawn.alt}
          sizes="(min-width: 60rem) 28vw, 66vw"
          placeholder="blur"
          {...loadEarly}
          data-parallax="-0.08"
          className={image}
        />
      </figure>
      <figure
        data-reveal
        className={cn(
          reveal.curtain,
          reveal.late,
          'col-start-6 col-end-13 row-start-1 mt-[45%] overflow-hidden border-10 border-sage',
        )}
      >
        <Image
          src={PHOTOS.experiencePool.src}
          alt={PHOTOS.experiencePool.alt}
          sizes="(min-width: 60rem) 24vw, 58vw"
          placeholder="blur"
          {...loadEarly}
          data-parallax="0.1"
          className={image}
        />
      </figure>
    </div>
  )
}
