import { useMemo } from 'react'
import {
  cremationMaxKg,
  formatPrice,
  parseWeightKg,
  quoteCremation,
  type CremationCatalog,
  type CremationModalityId,
} from '@jardin-amores/core'
import {
  CotizadorGrupo,
  CotizadorOpcion,
  CotizadorResultado,
} from '~/components/cotizador-opciones'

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
  const maxKg = cremationMaxKg(catalog)
  const quote = useMemo(() => {
    if (!modality || weightKg == null) return null
    return quoteCremation(catalog, modality, weightKg)
  }, [catalog, modality, weightKg])

  const empty =
    weightKg != null && maxKg != null && weightKg > maxKg
      ? `No hay un precio publicado para más de ${maxKg} kg. Escribinos y lo vemos.`
      : 'Elegí la modalidad y el peso para ver el valor.'

  return (
    <div className="flex flex-col gap-6">
      <CotizadorGrupo legend="Modalidad">
        {catalog.modalities.map((item) => (
          <CotizadorOpcion
            key={item.id}
            name="cremation-modality"
            checked={modality === item.id}
            onSelect={() => onModality(item.id)}
            title={item.name}
            detail={item.characteristics}
          />
        ))}
      </CotizadorGrupo>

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
          {catalog.weightBands.length > 0
            ? `Tramos publicados: ${catalog.weightBands.map((band) => band.label).join(', ')}.`
            : 'Todavía no hay tramos de peso publicados.'}
        </p>
      </div>

      <CotizadorResultado
        label={quote?.label}
        price={quote ? formatPrice(quote.price) : undefined}
        empty={empty}
      />
    </div>
  )
}
