import type { ComponentPropsWithoutRef } from 'react'
import { buttonClass, type ButtonStyle } from './button-class'

type ButtonProps = Omit<ComponentPropsWithoutRef<'button'>, 'className'> & ButtonStyle

export function Button({ variant, size, block, className, type = 'button', ...props }: ButtonProps) {
  return <button type={type} className={buttonClass({ variant, size, block, className })} {...props} />
}
