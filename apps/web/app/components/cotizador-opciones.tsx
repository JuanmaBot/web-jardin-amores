import type { ReactNode } from 'react'

export const cotizadorRadio =
  'flex min-h-14 cursor-pointer items-center gap-3 rounded-lg border border-borde bg-blanco px-4 has-checked:border-bosque has-checked:ring-2 has-checked:ring-bosque/25'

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
}: {
  name: string
  checked: boolean
  onSelect: () => void
  title: string
  detail?: string
}) {
  return (
    <label className={cotizadorRadio}>
      <input
        type="radio"
        name={name}
        checked={checked}
        onChange={onSelect}
        className="h-5 w-5 accent-bosque"
      />
      <span>
        <span className="block font-semibold">{title}</span>
        {detail ? (
          <span className="text-small text-tinta-suave">{detail}</span>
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
  empty: string
}) {
  return (
    <div className="rounded-xl bg-blanco/70 p-5" aria-live="polite">
      {label && price ? (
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
