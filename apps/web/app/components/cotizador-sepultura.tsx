import { useState } from 'react'
import {
  burialPlanPrice,
  burialPlansForPriceTable,
  burialSizeForWeight,
  formatPrice,
  smallPetBandForWeight,
  type BurialCatalog,
  type BurialPlanId,
  type SmallPetKind,
} from '@jardin-amores/core'
import { CotizadorPeso } from '~/components/cotizador-peso'
import {
  CotizadorGrupo,
  CotizadorOpcion,
  CotizadorResultado,
} from '~/components/cotizador-opciones'

export type BurialQuoteChoice = {
  weightKg: number | null
  plan: BurialPlanId | ''
  smallKind: SmallPetKind | ''
}

export const emptyBurialChoice: BurialQuoteChoice = {
  weightKg: null,
  plan: '',
  smallKind: '',
}

export function smallPetMaxKg(catalog: BurialCatalog): number | null {
  if (catalog.smallPets.bands.length === 0) return null
  return Math.max(...catalog.smallPets.bands.map((band) => band.maxKg))
}

export function burialMaxKg(catalog: BurialCatalog): number {
  const sizeMax =
    catalog.sizes.length > 0
      ? Math.max(...catalog.sizes.map((size) => size.maxKg))
      : 0
  return Math.max(sizeMax, smallPetMaxKg(catalog) ?? 0, 1)
}

export function burialScaleForWeight(
  catalog: BurialCatalog,
  weightKg: number,
): 'small' | 'standard' | null {
  const smallMax = smallPetMaxKg(catalog)
  if (smallMax != null && weightKg <= smallMax) return 'small'
  if (burialSizeForWeight(catalog, weightKg)) return 'standard'
  return null
}

export function burialQuoteFromChoice(
  catalog: BurialCatalog,
  choice: BurialQuoteChoice,
): { price: number; label: string; weightKg: number } | null {
  if (choice.weightKg == null) return null
  const scale = burialScaleForWeight(catalog, choice.weightKg)

  if (scale === 'small') {
    if (!choice.smallKind) return null
    const bandId = smallPetBandForWeight(catalog, choice.weightKg)
    const band = catalog.smallPets.bands.find((item) => item.id === bandId)
    const price = bandId ? catalog.smallPets[choice.smallKind][bandId] : 0
    if (!band || !price) return null
    const kindLabel =
      choice.smallKind === 'individual'
        ? 'Sepultura individual'
        : 'Sepultura colectiva (hasta 5 mascotas)'
    return {
      price,
      label: `${kindLabel} · ${band.label}`,
      weightKg: choice.weightKg,
    }
  }

  if (scale !== 'standard' || !choice.plan) return null
  const sizeId = burialSizeForWeight(catalog, choice.weightKg)
  const size = catalog.sizes.find((item) => item.id === sizeId)
  const plan = catalog.plans.find((item) => item.id === choice.plan)
  if (!size || !plan) return null
  const price = burialPlanPrice(size, plan.id)
  if (!price) return null
  return {
    price,
    label: `${plan.name} · ${size.name} (${size.weightLabel})`,
    weightKg: choice.weightKg,
  }
}

export function burialWeightDisplayRange(
  catalog: BurialCatalog,
  weightKg: number,
): { min: number; max: number } | null {
  const kg = Math.round(weightKg)
  const scale = burialScaleForWeight(catalog, kg)
  if (scale === 'small') {
    const bandId = smallPetBandForWeight(catalog, kg)
    const sorted = [...catalog.smallPets.bands].sort((a, b) => a.maxKg - b.maxKg)
    const index = sorted.findIndex((band) => band.id === bandId)
    const band = sorted[index]
    if (!band || index < 0) return null
    const min = index === 0 ? 1 : sorted[index - 1].maxKg + 1
    return { min, max: band.maxKg }
  }
  if (scale === 'standard') {
    const sizeId = burialSizeForWeight(catalog, kg)
    const size = catalog.sizes.find((item) => item.id === sizeId)
    if (!size) return null
    return { min: size.minKg, max: size.maxKg }
  }
  return null
}

function burialPlanDetail(
  plan: BurialCatalog['plans'][number],
  price: number,
): string {
  const highlights = plan.includes.slice(0, 2).join(' · ')
  return highlights ? `${formatPrice(price)} · ${highlights}` : formatPrice(price)
}

function captionForWeight(catalog: BurialCatalog, weightKg: number): string {
  const scale = burialScaleForWeight(catalog, weightKg)
  if (scale === 'small') {
    const bandId = smallPetBandForWeight(catalog, weightKg)
    const band = catalog.smallPets.bands.find((item) => item.id === bandId)
    return band
      ? `Pequeña mascota · ${band.label.toLowerCase()}`
      : 'Pequeña mascota'
  }
  if (scale === 'standard') {
    const sizeId = burialSizeForWeight(catalog, weightKg)
    const size = catalog.sizes.find((item) => item.id === sizeId)
    return size ? `${size.name} · ${size.weightLabel}` : 'Elegí el tipo de parcela'
  }
  return `No hay un precio publicado para más de ${burialMaxKg(catalog)} kilos. Escribinos y lo vemos.`
}

export function CotizadorSepultura({
  catalog,
  choice,
  onChange,
}: {
  catalog: BurialCatalog
  choice: BurialQuoteChoice
  onChange: (choice: BurialQuoteChoice) => void
}) {
  const [previewWeightKg, setPreviewWeightKg] = useState<number | null>(null)
  const quote = burialQuoteFromChoice(catalog, choice)
  const plans = burialPlansForPriceTable(catalog.plans)
  const maxKg = burialMaxKg(catalog)
  const minKg = 1
  const scale =
    choice.weightKg != null
      ? burialScaleForWeight(catalog, choice.weightKg)
      : null
  const sizeId =
    choice.weightKg != null && scale === 'standard'
      ? burialSizeForWeight(catalog, choice.weightKg)
      : null
  const size = catalog.sizes.find((item) => item.id === sizeId)
  const smallBandId =
    choice.weightKg != null && scale === 'small'
      ? smallPetBandForWeight(catalog, choice.weightKg)
      : null

  const marcas = [
    ...catalog.smallPets.bands.map((band) => ({
      kg: band.maxKg,
      label: String(band.maxKg),
    })),
    ...catalog.sizes.map((item) => ({
      kg: item.maxKg,
      label: String(item.maxKg),
    })),
  ].filter(
    (marca, index, list) =>
      marca.kg >= minKg &&
      marca.kg <= maxKg &&
      list.findIndex((item) => item.kg === marca.kg) === index,
  )

  function setWeight(weightKg: number) {
    setPreviewWeightKg(null)
    const nextScale = burialScaleForWeight(catalog, weightKg)
    const prevScale =
      choice.weightKg != null
        ? burialScaleForWeight(catalog, choice.weightKg)
        : null
    onChange({
      weightKg,
      plan: nextScale === 'standard' && prevScale === 'standard' ? choice.plan : '',
      smallKind:
        nextScale === 'small' && prevScale === 'small' ? choice.smallKind : '',
    })
  }

  const captionKg = previewWeightKg ?? choice.weightKg

  return (
    <div className="flex flex-col gap-6">
      <CotizadorPeso
        min={minKg}
        max={maxKg}
        step={1}
        value={choice.weightKg}
        onChange={setWeight}
        onPreview={setPreviewWeightKg}
        rangoParaKg={(kg) => burialWeightDisplayRange(catalog, kg)}
        marcas={marcas}
        caption={
          captionKg != null ? captionForWeight(catalog, captionKg) : undefined
        }
      />

      {scale === 'small' && (
        <div key="small" className="cotizador-opciones-entra">
          <CotizadorGrupo legend="Tipo de sepultura">
            <CotizadorOpcion
              name="burial-small-kind"
              checked={choice.smallKind === 'individual'}
              onSelect={() => onChange({ ...choice, smallKind: 'individual' })}
              title="Sepultura individual"
              detail={
                smallBandId
                  ? formatPrice(catalog.smallPets.individual[smallBandId] ?? 0)
                  : undefined
              }
              accessibleLabel={
                smallBandId
                  ? `Sepultura individual, ${formatPrice(catalog.smallPets.individual[smallBandId] ?? 0)}`
                  : 'Sepultura individual'
              }
            />
            <CotizadorOpcion
              name="burial-small-kind"
              checked={choice.smallKind === 'colectiva'}
              onSelect={() => onChange({ ...choice, smallKind: 'colectiva' })}
              title="Sepultura colectiva"
              detail={
                smallBandId
                  ? `${formatPrice(catalog.smallPets.colectiva[smallBandId] ?? 0)} · hasta 5 mascotas`
                  : 'Hasta 5 mascotas'
              }
              accessibleLabel={
                smallBandId
                  ? `Sepultura colectiva hasta 5 mascotas, ${formatPrice(catalog.smallPets.colectiva[smallBandId] ?? 0)}`
                  : 'Sepultura colectiva hasta 5 mascotas'
              }
            />
          </CotizadorGrupo>
        </div>
      )}

      {scale === 'standard' && (
        <div key="standard" className="cotizador-opciones-entra">
          <CotizadorGrupo legend="Tipo de parcela">
            {plans.map((plan) => {
              const price = size ? burialPlanPrice(size, plan.id) : null
              return (
                <CotizadorOpcion
                  key={plan.id}
                  name="burial-plan"
                  checked={choice.plan === plan.id}
                  onSelect={() => onChange({ ...choice, plan: plan.id })}
                  title={plan.name}
                  detail={price ? burialPlanDetail(plan, price) : undefined}
                  accessibleLabel={
                    price ? `${plan.name}, ${formatPrice(price)}` : plan.name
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
          choice.weightKg != null && scale == null
            ? `No hay un precio publicado para más de ${maxKg} kilos. Escribinos y lo vemos.`
            : undefined
        }
      />
    </div>
  )
}

export function burialChoiceSearch(choice: BurialQuoteChoice): string {
  const params = new URLSearchParams()
  if (choice.weightKg == null) return ''
  params.set('peso', String(Math.round(choice.weightKg)))
  if (choice.smallKind) params.set('tipo', choice.smallKind)
  if (choice.plan) params.set('plan', choice.plan)
  const query = params.toString()
  return query ? `?${query}` : ''
}

export function burialChoiceFromSearch(
  catalog: BurialCatalog,
  params: URLSearchParams,
): BurialQuoteChoice {
  const empty = { ...emptyBurialChoice }
  const pesoRaw = params.get('peso')
  const peso = pesoRaw ? Number(pesoRaw.replace(',', '.')) : NaN
  if (Number.isFinite(peso) && peso > 0) {
    const tipo = params.get('tipo')
    const plan = params.get('plan') ?? ''
    return {
      weightKg: Math.round(peso),
      smallKind: tipo === 'individual' || tipo === 'colectiva' ? tipo : '',
      plan: catalog.plans.some((item) => item.id === plan) ? plan : '',
    }
  }

  if (params.get('chica') === '1') {
    const band = catalog.smallPets.bands.find(
      (item) => item.id === params.get('tramo'),
    )
    const kind = params.get('tipo')
    return {
      ...empty,
      weightKg: band?.maxKg ?? null,
      smallKind: kind === 'individual' || kind === 'colectiva' ? kind : '',
    }
  }

  const plan = params.get('plan') ?? ''
  const size = catalog.sizes.find((item) => item.id === params.get('tamano'))
  if (!plan && !size) return empty
  return {
    ...empty,
    weightKg: size?.minKg ?? null,
    plan: catalog.plans.some((item) => item.id === plan) ? plan : '',
  }
}
