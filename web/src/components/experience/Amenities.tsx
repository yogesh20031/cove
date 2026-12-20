import { CheckIcon } from '@/components/icons/CheckIcon'
import { AMENITIES } from '@/content/experience'

export function Amenities() {
  return (
    <ul
      aria-label="Comfort and technology"
      data-reveal-group
      className="gap-x-10 gap-y-3 mt-section-head flex flex-wrap border-t border-rule pt-8 text-meta"
    >
      {AMENITIES.map((item) => (
        <li key={item} className="gap-2.5 flex items-center">
          <CheckIcon className="text-gold-text" />
          {item}
        </li>
      ))}
    </ul>
  )
}
