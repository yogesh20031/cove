import { Icon, type IconProps } from './Icon'

export function CardIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <rect x="3.5" y="6" width="17" height="12" fill="none" stroke="currentColor" strokeWidth="1.5" />
      <path d="M3.5 10h17M7 14.5h4" stroke="currentColor" strokeWidth="1.5" />
    </Icon>
  )
}
