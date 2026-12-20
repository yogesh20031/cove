import Image from 'next/image'
import { PhotoTag } from '@/components/ui/PhotoTag'
import type { Treatment } from '@/content/treatments'
import { cn } from '@/lib/cn'
import styles from './TreatmentsFeature.module.css'

const count = (n: number) => String(n).padStart(2, '0')

// Desktop only, and hidden from screen readers: the open row already says which treatment this is.
export function TreatmentStage({
  treatments,
  current,
}: {
  treatments: readonly Treatment[]
  current: number
}) {
  return (
    <div
      aria-hidden="true"
      className="sticky top-[calc(var(--spacing-header)+2rem)] mt-6 hidden aspect-[4/5] w-[min(100%,27rem)] justify-self-end overflow-hidden bg-sand lg:block"
    >
      {treatments.map((treatment, index) => (
        <figure key={treatment.id} className={cn(styles.figure, index === current && styles.shown)}>
          <Image
            src={treatment.photo.src}
            alt=""
            fill
            sizes="27rem"
            className={cn(treatment.focus === 'lower-right' && styles.lowerRight)}
          />
          <PhotoTag meta={`${count(index + 1)} / ${count(treatments.length)}`}>{treatment.name}</PhotoTag>
        </figure>
      ))}
    </div>
  )
}
