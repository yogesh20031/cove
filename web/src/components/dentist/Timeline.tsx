import { TIMELINE } from '@/content/dentist'
import { cn } from '@/lib/cn'
import styles from './Timeline.module.css'

export function Timeline() {
  return (
    <div data-reveal className={styles.wrap}>
      <ol
        data-reveal-group
        className={cn(styles.list, 'gap-7 relative grid pl-6 lg:grid-cols-5 lg:gap-8 lg:pt-8 lg:pl-0')}
      >
        {TIMELINE.map(({ year, what, where, founding }) => (
          <li
            key={year}
            className={cn(
              styles.item,
              founding && styles.founding,
              'gap-1 relative grid content-start lg:pr-4',
            )}
          >
            <span className="serif text-[1.6rem] leading-none lining-nums">{year}</span>
            <span className="mt-1.5 text-meta font-semibold">{what}</span>
            <span className="text-small text-ink-soft">{where}</span>
          </li>
        ))}
      </ol>
    </div>
  )
}
