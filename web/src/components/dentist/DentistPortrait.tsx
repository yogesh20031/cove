import Image from 'next/image'
import { loadEarly } from '@/lib/image-loading'
import { PhotoTag } from '@/components/ui/PhotoTag'
import reveal from '@/components/ui/reveal.module.css'
import { DENTIST } from '@/content/dentist'
import { PHOTOS } from '@/content/images'
import { cn } from '@/lib/cn'

export function DentistPortrait() {
  return (
    <figure
      data-reveal
      className={cn(reveal.curtain, 'relative w-[min(100%,30rem)] justify-self-start overflow-hidden')}
    >
      <Image
        src={PHOTOS.dentist.src}
        alt={PHOTOS.dentist.alt}
        sizes="(min-width: 60rem) 30rem, 100vw"
        placeholder="blur"
        {...loadEarly}
        className="aspect-[4/5] h-auto w-full object-cover object-[50%_20%]"
      />
      <PhotoTag meta={DENTIST.since}>{DENTIST.position}</PhotoTag>
    </figure>
  )
}
