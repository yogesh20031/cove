import { Icon, type IconProps } from './Icon'

export function InstagramIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <rect x="4" y="4" width="16" height="16" rx="4.5" fill="none" stroke="currentColor" strokeWidth="1.5" />
      <circle cx="12" cy="12" r="3.6" fill="none" stroke="currentColor" strokeWidth="1.5" />
      <circle cx="16.9" cy="7.1" r="1" fill="currentColor" />
    </Icon>
  )
}
