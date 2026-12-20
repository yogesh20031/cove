import { Icon, type IconProps } from './Icon'

export function ChatIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <path
        d="M4.5 19.5 5.6 16A8 8 0 1 1 8.4 18.6Z"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <path
        d="M9.2 9.3c.3 2.2 2.3 4.3 4.6 4.8l1-.9 1.4.7c-.2.9-.9 1.5-1.9 1.4-3-.3-5.8-3.1-6.1-6.1-.1-1 .5-1.7 1.4-1.9l.7 1.4Z"
        fill="currentColor"
      />
    </Icon>
  )
}
