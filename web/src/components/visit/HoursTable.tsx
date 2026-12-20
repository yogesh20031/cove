import { shortTime } from '@/content/format'
import { PRACTICE } from '@/content/practice'

export function HoursTable() {
  return (
    <table className="w-full border-collapse text-small tabular-nums">
      <caption className="sr-only">Opening hours</caption>
      <tbody>
        {PRACTICE.hours.map((row) => (
          <tr key={row.label} className="border-t border-rule first:border-t-0 [&:first-child>*]:pt-0">
            <th scope="row" className="py-2.5 text-left font-normal text-ink-soft">
              {row.label}
            </th>
            <td className="py-2.5 text-right">
              {row.open ? `${shortTime(row.open)} – ${shortTime(row.close)}` : 'Closed'}
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  )
}
