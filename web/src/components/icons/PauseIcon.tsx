import { Icon, type IconProps } from './Icon'

export function PauseIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <path d="M9 6.5v11M15 6.5v11" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" />
    </Icon>
  )
}
