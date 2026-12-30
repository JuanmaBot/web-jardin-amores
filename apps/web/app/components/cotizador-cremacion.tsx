import { useMemo, useState } from 'react'
import {
  cremationBandForWeight,
  cremationMaxKg,
  formatPrice,
  quoteCremation,
  type CremationCatalog,
  type CremationModalityId,
} from '@jardin-amores/core'
import { CotizadorPeso, type CotizadorPesoRango } from '~/components/cotizador-peso'
import {
  CotizadorGrupo,
  CotizadorOpcion,
  CotizadorResultado,
} from '~/components/cotizador-opciones'

export function cremationWeightDisplayRange(
  catalog: CremationCatalog,
  weightKg: number,
): CotizadorPesoRango | null {
  const kg = Math.round(weightKg)
  const bandId = cremationBandForWeight(catalog, kg)
  if (!bandId) return null
  const sorted = [...catalog.weightBands].sort((a, b) => a.maxKg - b.maxKg)
  const index = sorted.findIndex((band) => band.id === bandId)
  const band = sorted[index]
  if (!band || index < 0) return null
  const min = index === 0 ? 1 : sorted[index - 1].maxKg + 1
  return { min, max: band.maxKg }
}

function captionForWeight(catalog: CremationCatalog, weightKg: number): string {
  const rango = cremationWeightDisplayRange(catalog, weightKg)
  const bandId = cremationBandForWeight(catalog, weightKg)
  const band = catalog.weightBands.find((item) => item.id === bandId)
  if (band && rango) {
    return band.label
  }
  const maxKg = cremationMaxKg(catalog)
  if (maxKg != null && weightKg > maxKg) {
    return `No hay un precio publicado para más de ${maxKg} kilos. Escribinos y lo vemos.`
  }
  return 'Elegí la modalidad para ver el valor.'
}

export function CotizadorCremacion({
  catalog,
  modality,
  weightKg,
  onModality,
  onWeightKg,
}: {
  catalog: CremationCatalog
  modality: CremationModalityId | ''
  weightKg: number | null
  onModality: (value: CremationModalityId | '') => void
  onWeightKg: (value: number) => void
}) {
  const [previewWeightKg, setPreviewWeightKg] = useState<number | null>(null)
  const maxKg = cremationMaxKg(catalog) ?? 50
  const minKg = 1

  const marcas = catalog.weightBands
    .map((band) => ({
      kg: band.maxKg,
      label: String(band.maxKg),
    }))
    .filter(
      (marca, index, list) =>
        marca.kg >= minKg &&
        marca.kg <= maxKg &&
        list.findIndex((item) => item.kg === marca.kg) === index,
    )

  const bandId =
    weightKg != null ? cremationBandForWeight(catalog, weightKg) : null
  const inRange = weightKg != null && bandId != null

  const quote = useMemo(() => {
    if (!modality || weightKg == null || !bandId) return null
    return quoteCremation(catalog, modality, weightKg)
  }, [bandId, catalog, modality, weightKg])

  function setWeight(kg: number) {
    setPreviewWeightKg(null)
    const nextBand = cremationBandForWeight(catalog, kg)
    const prevBand =
      weightKg != null ? cremationBandForWeight(catalog, weightKg) : null
    onWeightKg(kg)
    if (nextBand !== prevBand) onModality('')
  }

  const captionKg = previewWeightKg ?? weightKg

  return (
    <div className="flex flex-col gap-6">
      <CotizadorPeso
        min={minKg}
        max={maxKg}
        step={1}
        value={weightKg}
        onChange={setWeight}
        onPreview={setPreviewWeightKg}
        rangoParaKg={(kg) => cremationWeightDisplayRange(catalog, kg)}
        marcas={marcas}
        caption={
          captionKg != null ? captionForWeight(catalog, captionKg) : undefined
        }
      />

      {inRange && (
        <div key={bandId ?? 'band'} className="cotizador-opciones-entra">
          <CotizadorGrupo legend="Modalidad">
            {catalog.modalities.map((item) => {
              const price = bandId ? item.prices[bandId] : null
              return (
                <CotizadorOpcion
                  key={item.id}
                  name="cremation-modality"
                  checked={modality === item.id}
                  onSelect={() => onModality(item.id)}
                  title={item.name}
                  detail={
                    price
                      ? `${item.characteristics} · ${formatPrice(price)}`
                      : item.characteristics
                  }
                  accessibleLabel={
                    price
                      ? `${item.name}, ${formatPrice(price)}`
                      : item.name
                  }
                />
              )
            })}
          </CotizadorGrupo>
        </div>
      )}

      <CotizadorResultado
        label={quote?.label}
        price={quote ? formatPrice(quote.price) : undefined}
        empty={
          weightKg != null && !bandId
            ? `No hay un precio publicado para más de ${maxKg} kilos. Escribinos y lo vemos.`
            : undefined
        }
      />
    </div>
  )
}