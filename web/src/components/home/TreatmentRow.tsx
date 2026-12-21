import Image from 'next/image'
import { loadEarly } from '@/lib/image-loading'
import { TextLink } from '@/components/ui/TextLink'
import { feeFrom, type Treatment } from '@/content/treatments'
import { money } from '@/content/format'
import { cn } from '@/lib/cn'
import styles from './TreatmentsFeature.module.css'

type TreatmentRowProps = {
  treatment: Treatment
  number: string
  open: boolean
  collapsed: boolean
  onOpen: () => void
  onFilled: () => void
}

export function TreatmentRow({ treatment, number, open, collapsed, onOpen, onFilled }: TreatmentRowProps) {
  const buttonId = `tx-${treatment.id}-button`
  const panelId = `tx-${treatment.id}-panel`
  return (
    <li className={cn('relative border-t border-rule', open && styles.active, collapsed && styles.collapsed)}>
      <span className={styles.progress} aria-hidden="true">
        <span onAnimationEnd={onFilled} />
      </span>
      <h3>
        <button
          type="button"
          id={buttonId}
          aria-expanded={open}
          aria-controls={panelId}
          onClick={onOpen}
          className="group gap-4 grid w-full grid-cols-[2.5rem_minmax(0,1fr)_auto] items-baseline py-6 text-left"
        >
          <span className="text-caption font-semibold text-gold-text tabular-nums">{number}</span>
          <span
            className={cn(
              'serif text-tx transition-colors duration-400 group-hover:text-ink',
              open ? 'text-ink' : 'text-ink/62',
            )}
          >
            {treatment.name}
          </span>
          <span className="text-label font-semibold whitespace-nowrap text-gold-text tabular-nums">
            {feeFrom(treatment)}
          </span>
        </button>
      </h3>
      <div id={panelId} role="region" aria-labelledby={buttonId} inert={collapsed} className={styles.body}>
        <div className={cn(styles.inner, 'pl-14')}>
          <Image
            src={treatment.photo.src}
            alt=""
            sizes="(min-width: 60rem) 1px, 100vw"
            placeholder="blur"
            {...loadEarly}
            className={cn(
              'mb-5 -ml-14 aspect-[16/10] h-auto w-[calc(100%+3.5rem)] max-w-none object-cover lg:hidden',
              treatment.focus === 'lower-right' && styles.lowerRight,
            )}
          />
          <p className="max-w-120 text-ink-soft">{treatment.description}</p>
          <dl className="gap-x-10 gap-y-3 mt-5 mb-6 flex flex-wrap">
            <div>
              <dt className="text-caption text-ink-soft">Fee</dt>
              <dd className="font-semibold tabular-nums">
                {money(treatment.fee.from)} {treatment.fee.unit}
              </dd>
            </div>
            <div>
              <dt className="text-caption text-ink-soft">Time</dt>
              <dd className="font-semibold tabular-nums">{treatment.time}</dd>
            </div>
          </dl>
          <div className="gap-x-8 gap-y-3 flex flex-wrap pb-7">
            <TextLink href={`/book?visit=${treatment.id}`}>
              Book a {treatment.shortName} consultation
            </TextLink>
            <TextLink href={`/treatments/${treatment.slug}`}>About {treatment.shortName}</TextLink>
          </div>
        </div>
      </div>
    </li>
  )
}
