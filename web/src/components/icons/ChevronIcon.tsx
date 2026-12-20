import { Icon, type IconProps } from './Icon'

export function ChevronIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <path
        d="m14.5 6-6 6 6 6"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Icon>
  )
}
