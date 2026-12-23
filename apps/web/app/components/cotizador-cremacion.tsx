import { useMemo, useState } from 'react'
import {
  formatPrice,
  parseWeightKg,
  quoteCremation,
  type CremationCatalog,
  type CremationModalityId,
} from '@jardin-amores/core'

const radio =
  'flex min-h-14 cursor-pointer items-center gap-3 rounded-lg border border-borde bg-blanco px-4 has-checked:border-bosque has-checked:ring-2 has-checked:ring-bosque/25'

export function CotizadorCremacion({
  catalog,
  modality,
  weight,
  onModality,
  onWeight,
}: {
  catalog: CremationCatalog
  modality: CremationModalityId | ''
  weight: string
  onModality: (value: CremationModalityId) => void
  onWeight: (value: string) => void
}) {
  const weightKg = parseWeightKg(weight)
  const quote = useMemo(() => {
    if (!modality || weightKg == null) return null
    return quoteCremation(catalog, modality, weightKg)
  }, [catalog, modality, weightKg])

  return (
    <div className="flex flex-col gap-6">
      <fieldset className="flex flex-col gap-3">
        <legend className="text-ui font-semibold text-bosque">Modalidad</legend>
        {catalog.modalities.map((item) => (
          <label key={item.id} className={radio}>
            <input
              type="radio"
              name="cremation-modality"
              checked={modality === item.id}
              onChange={() => onModality(item.id)}
              className="h-5 w-5 accent-bosque"
            />
            <span>
              <span className="block font-semibold">{item.name}</span>
              <span className="text-small text-tinta-suave">
                {item.characteristics}
              </span>
            </span>
          </label>
        ))}
      </fieldset>

      <div className="flex flex-col gap-1.5">
        <label htmlFor="cremation-weight" className="text-ui font-semibold text-bosque">
          Peso de la mascota (kg)
        </label>
        <input
          id="cremation-weight"
          inputMode="decimal"
          value={weight}
          onChange={(event) => onWeight(event.target.value)}
          className="min-h-12 w-full max-w-40 rounded-lg border border-borde bg-blanco px-4"
        />
        <p className="text-small text-tinta-suave">
          Hay precio publicado hasta 24 kg y hasta 50 kg.
        </p>
      </div>

      <div className="rounded-xl bg-blanco/70 p-5" aria-live="polite">
        {quote ? (
          <>
            <p className="text-small text-tinta-suave">{quote.label}</p>
            <p className="display mt-1 text-h2 text-bosque tabular-nums">
              {formatPrice(quote.price)}
            </p>
          </>
        ) : weightKg != null && weightKg > 50 ? (
          <p className="text-tinta-suave">
            No hay un precio publicado para más de 50 kg. Escribinos y lo vemos.
          </p>
        ) : (
          <p className="text-tinta-suave">
            Elegí la modalidad y el peso para ver el valor.
          </p>
        )}
      </div>
    </div>
  )
}

export function useCremationQuoteState() {
  const [modality, setModality] = useState<CremationModalityId | ''>('')
  const [weight, setWeight] = useState('')
  return { modality, weight, setModality, setWeight }
}
