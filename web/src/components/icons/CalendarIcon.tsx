import { Icon, type IconProps } from './Icon'

export function CalendarIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <rect x="4" y="5.5" width="16" height="14" fill="none" stroke="currentColor" strokeWidth="1.5" />
      <path d="M4 10h16M8.5 3.5v4M15.5 3.5v4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </Icon>
  )
}
