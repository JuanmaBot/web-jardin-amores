import type { ButtonHTMLAttributes } from 'react'
import { cx } from './cx'

export type ButtonVariant = 'primary' | 'secondary' | 'onDark' | 'quiet'
export type ButtonSize = 'md' | 'sm'

const base =
  'inline-flex items-center justify-center gap-2.5 rounded-full font-sans font-semibold no-underline select-none ' +
  'transition-[transform,background-color,border-color,color] duration-150 ease-out active:scale-[0.97] ' +
  'focus-visible:outline-offset-4 disabled:opacity-60 disabled:active:scale-100'

const variants: Record<ButtonVariant, string> = {
  primary:
    'bg-terracota text-blanco [@media(hover:hover)]:hover:bg-terracota-hondo',
  secondary:
    'border border-bosque/70 text-bosque [@media(hover:hover)]:hover:border-bosque [@media(hover:hover)]:hover:bg-bosque [@media(hover:hover)]:hover:text-papel',
  onDark:
    'border border-papel/70 text-papel [@media(hover:hover)]:hover:bg-papel [@media(hover:hover)]:hover:text-bosque',
  quiet:
    'text-bosque underline decoration-bosque/40 underline-offset-4 [@media(hover:hover)]:hover:decoration-bosque',
}

const sizes: Record<ButtonSize, string> = {
  md: 'min-h-13 px-7 text-[1.0625rem]',
  sm: 'min-h-11 px-5 text-ui',
}

export function buttonStyles(
  options: {
    variant?: ButtonVariant
    size?: ButtonSize
    className?: string
  } = {},
) {
  const { variant = 'primary', size = 'md', className } = options
  return cx(
    base,
    variants[variant],
    variant === 'quiet' ? 'min-h-12 px-1 text-ui' : sizes[size],
    className,
  )
}

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant
  size?: ButtonSize
}

export function Button({
  variant,
  size,
  className,
  type = 'button',
  ...props
}: ButtonProps) {
  return (
    <button
      type={type}
      className={buttonStyles({ variant, size, className })}
      {...props}
    />
  )
}
