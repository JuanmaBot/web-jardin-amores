import type { ReactNode } from 'react'

export const cotizadorRadio =
  'flex min-h-14 cursor-pointer items-start gap-3 rounded-lg border border-borde bg-blanco px-4 py-3.5 has-checked:border-bosque has-checked:ring-2 has-checked:ring-bosque/25'

export function CotizadorGrupo({
  legend,
  children,
}: {
  legend: string
  children: ReactNode
}) {
  return (
    <fieldset className="flex flex-col gap-3">
      <legend className="text-ui font-semibold text-bosque">{legend}</legend>
      {children}
    </fieldset>
  )
}

export function CotizadorOpcion({
  name,
  checked,
  onSelect,
  title,
  detail,
  accessibleLabel,
}: {
  name: string
  checked: boolean
  onSelect: () => void
  title: string
  detail?: string
  accessibleLabel?: string
}) {
  return (
    <label className={cotizadorRadio}>
      <input
        type="radio"
        name={name}
        checked={checked}
        onChange={onSelect}
        aria-label={accessibleLabel ?? (detail ? `${title}, ${detail}` : title)}
        className="mt-0.5 h-5 w-5 shrink-0 accent-bosque"
      />
      <span className="flex min-w-0 flex-col gap-1">
        <span className="font-semibold leading-snug">{title}</span>
        {detail ? (
          <span className="text-small leading-snug text-tinta-suave">{detail}</span>
        ) : null}
      </span>
    </label>
  )
}

export function CotizadorResultado({
  label,
  price,
  empty,
}: {
  label?: string
  price?: string
  /** Solo para avisos (p. ej. peso fuera de tramo). Sin selección de opción, no renderizar. */
  empty?: string
}) {
  const hasQuote = Boolean(label && price)
  if (!hasQuote && !empty) return null

  return (
    <div className="rounded-xl bg-blanco/70 p-5" aria-live="polite">
      {hasQuote ? (
        <>
          <p className="text-small text-tinta-suave">{label}</p>
          <p className="display mt-1 text-h2 text-bosque tabular-nums">{price}</p>
        </>
      ) : (
        <p className="text-tinta-suave">{empty}</p>
      )}
    </div>
  )
}
