import { Icon, type IconProps } from './Icon'

export function ArrowIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <path
        d="M7 17 17 7M8 7h9v9"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Icon>
  )
}
