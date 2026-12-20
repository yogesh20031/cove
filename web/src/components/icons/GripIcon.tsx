import { Icon, type IconProps } from './Icon'

export function GripIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <path d="M9 6v12M15 6v12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </Icon>
  )
}
