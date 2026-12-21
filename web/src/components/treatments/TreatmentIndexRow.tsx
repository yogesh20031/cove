import Image from 'next/image'
import { loadEarly } from '@/lib/image-loading'
import { TextLink } from '@/components/ui/TextLink'
import { feeFrom, type Treatment } from '@/content/treatments'

export function TreatmentIndexRow({ treatment }: { treatment: Treatment }) {
  return (
    <li className="gap-6 grid border-b border-rule py-8 sm:grid-cols-[10rem_minmax(0,1fr)] lg:grid-cols-[12rem_minmax(0,1fr)_16rem] lg:gap-10">
      <Image
        src={treatment.photo.src}
        alt={treatment.photo.alt}
        sizes="(min-width: 40rem) 12rem, 100vw"
        placeholder="blur"
        {...loadEarly}
        className="aspect-[16/10] h-auto w-full object-cover sm:aspect-[4/5]"
      />
      <div>
        <h3 className="serif text-title">{treatment.name}</h3>
        <p className="mt-2 max-w-120 text-ink-soft">{treatment.summary}</p>
        <div className="gap-x-8 gap-y-3 mt-5 flex flex-wrap">
          <TextLink href={`/treatments/${treatment.slug}`}>About {treatment.shortName}</TextLink>
          <TextLink href={`/book?visit=${treatment.id}`}>Book an appointment</TextLink>
        </div>
      </div>
      <dl className="gap-3 grid content-start sm:col-start-2 lg:col-start-auto lg:text-right">
        <div>
          <dt className="sr-only">Fee</dt>
          <dd className="font-semibold tabular-nums">
            {feeFrom(treatment)} {treatment.fee.unit}
          </dd>
        </div>
        <div>
          <dt className="sr-only">Time</dt>
          <dd className="text-small text-ink-soft">{treatment.time}</dd>
        </div>
      </dl>
    </li>
  )
}
