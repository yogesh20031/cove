export function HairlineList({ items }: { items: readonly string[] }) {
  return (
    <ul data-reveal-group className="border-t border-rule">
      {items.map((item) => (
        <li key={item} className="border-b border-rule py-4 text-large">
          {item}
        </li>
      ))}
    </ul>
  )
}
