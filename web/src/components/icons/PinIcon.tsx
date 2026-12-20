import { Icon, type IconProps } from './Icon'

export function PinIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <path
        d="M12 21s7-6.2 7-11.5a7 7 0 1 0-14 0C5 14.8 12 21 12 21Z"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
      />
      <circle cx="12" cy="9.5" r="2.5" fill="none" stroke="currentColor" strokeWidth="1.5" />
    </Icon>
  )
}
