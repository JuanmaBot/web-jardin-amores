import {
  useId,
  type InputHTMLAttributes,
  type ReactNode,
  type SelectHTMLAttributes,
  type TextareaHTMLAttributes,
} from 'react'
import { cx } from './cx'

const control =
  'w-full rounded-lg border border-borde bg-blanco px-4 text-tinta placeholder:text-tinta-suave/70 ' +
  'transition-[border-color,box-shadow] duration-150 ' +
  'focus:border-bosque focus:outline-none focus:ring-2 focus:ring-bosque/25 ' +
  'user-invalid:border-error'

interface FieldShellProps {
  label: string
  hint?: string
  error?: string
  optional?: boolean
  className?: string
}

function FieldShell({
  id,
  label,
  hint,
  error,
  optional,
  required,
  className,
  children,
}: FieldShellProps & { id: string; required?: boolean; children: ReactNode }) {
  return (
    <div className={cx('flex flex-col gap-1.5', className)}>
      <label htmlFor={id} className="text-ui font-semibold text-bosque">
        {label}
        {required && (
          <span aria-hidden="true" className="text-terracota">
            {' '}
            *
          </span>
        )}
        {optional && (
          <span className="font-normal text-tinta-suave"> (opcional)</span>
        )}
      </label>
      {hint && (
        <p id={`${id}-hint`} className="text-small text-tinta-suave">
          {hint}
        </p>
      )}
      {children}
      {error && (
        <p id={`${id}-error`} role="alert" className="text-small font-semibold text-error">
          {error}
        </p>
      )}
    </div>
  )
}

function describedBy(id: string, hint?: string, error?: string) {
  return (
    [hint && `${id}-hint`, error && `${id}-error`].filter(Boolean).join(' ') ||
    undefined
  )
}

export type TextFieldProps = FieldShellProps &
  Omit<InputHTMLAttributes<HTMLInputElement>, 'className'>

export function TextField({
  label,
  hint,
  error,
  optional,
  className,
  ...props
}: TextFieldProps) {
  const id = useId()
  return (
    <FieldShell
      id={id}
      label={label}
      hint={hint}
      error={error}
      optional={optional}
      required={props.required}
      className={className}
    >
      <input
        id={id}
        aria-describedby={describedBy(id, hint, error)}
        aria-invalid={error ? true : undefined}
        className={cx(control, 'min-h-13')}
        {...props}
      />
    </FieldShell>
  )
}

export type TextAreaFieldProps = FieldShellProps &
  Omit<TextareaHTMLAttributes<HTMLTextAreaElement>, 'className'>

export function TextAreaField({
  label,
  hint,
  error,
  optional,
  className,
  rows = 4,
  ...props
}: TextAreaFieldProps) {
  const id = useId()
  return (
    <FieldShell
      id={id}
      label={label}
      hint={hint}
      error={error}
      optional={optional}
      required={props.required}
      className={className}
    >
      <textarea
        id={id}
        rows={rows}
        aria-describedby={describedBy(id, hint, error)}
        aria-invalid={error ? true : undefined}
        className={cx(control, 'py-3')}
        {...props}
      />
    </FieldShell>
  )
}

export type SelectFieldProps = FieldShellProps &
  Omit<SelectHTMLAttributes<HTMLSelectElement>, 'className'>

export function SelectField({
  label,
  hint,
  error,
  optional,
  className,
  children,
  ...props
}: SelectFieldProps) {
  const id = useId()
  return (
    <FieldShell
      id={id}
      label={label}
      hint={hint}
      error={error}
      optional={optional}
      required={props.required}
      className={className}
    >
      <select
        id={id}
        aria-describedby={describedBy(id, hint, error)}
        aria-invalid={error ? true : undefined}
        className={cx(control, 'min-h-13')}
        {...props}
      >
        {children}
      </select>
    </FieldShell>
  )
}
