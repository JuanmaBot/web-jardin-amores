import {
  burialPlanPrice,
  burialPlansForPriceTable,
  formatPrice,
  type BurialCatalog,
  type BurialPlanId,
  type BurialSizeId,
  type SmallPetBandId,
  type SmallPetKind,
} from '@jardin-amores/core'
import {
  CotizadorGrupo,
  CotizadorOpcion,
  CotizadorResultado,
} from '~/components/cotizador-opciones'

export type BurialPetScale = 'small' | 'standard' | ''

export type BurialQuoteChoice = {
  scale: BurialPetScale
  plan: BurialPlanId | ''
  size: BurialSizeId | ''
  smallBand: SmallPetBandId | ''
  smallKind: SmallPetKind | ''
}

export function smallPetMaxKg(catalog: BurialCatalog): number | null {
  if (catalog.smallPets.bands.length === 0) return null
  return Math.max(...catalog.smallPets.bands.map((band) => band.maxKg))
}

export function burialQuoteFromChoice(
  catalog: BurialCatalog,
  choice: BurialQuoteChoice,
): { price: number; label: string; weightKg: number } | null {
  if (choice.scale === 'small') {
    if (!choice.smallBand || !choice.smallKind) return null
    const band = catalog.smallPets.bands.find((item) => item.id === choice.smallBand)
    const price = catalog.smallPets[choice.smallKind][choice.smallBand]
    if (!band || !price) return null
    const kindLabel =
      choice.smallKind === 'individual'
        ? 'Sepultura individual'
        : 'Sepultura colectiva (hasta 5 mascotas)'
    return {
      price,
      label: `${kindLabel} · ${band.label}`,
      weightKg: band.maxKg,
    }
  }

  if (choice.scale !== 'standard' || !choice.plan || !choice.size) return null
  const size = catalog.sizes.find((item) => item.id === choice.size)
  const plan = catalog.plans.find((item) => item.id === choice.plan)
  if (!size || !plan) return null
  const price = burialPlanPrice(size, plan.id)
  if (!price) return null
  return {
    price,
    label: `${plan.name} · ${size.name} (${size.weightLabel})`,
    weightKg: size.minKg,
  }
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
  const maxSmallKg = smallPetMaxKg(catalog)
  const quote = burialQuoteFromChoice(catalog, choice)
  const plans = burialPlansForPriceTable(catalog.plans)

  function setScale(scale: BurialPetScale) {
    onChange({
      scale,
      plan: '',
      size: '',
      smallBand: '',
      smallKind: '',
    })
  }

  return (
    <div className="flex flex-col gap-6">
      <CotizadorGrupo legend="¿La mascota es pequeña?">
        <CotizadorOpcion
          name="burial-scale"
          checked={choice.scale === 'small'}
          onSelect={() => setScale('small')}
          title="Sí, es pequeña"
          detail={
            maxSmallKg != null
              ? `Hasta ${maxSmallKg} ${maxSmallKg === 1 ? 'kilo' : 'kilos'}`
              : 'Tarifa de pequeñas mascotas'
          }
        />
        <CotizadorOpcion
          name="burial-scale"
          checked={choice.scale === 'standard'}
          onSelect={() => setScale('standard')}
          title="No, es de mayor peso"
          detail="Elegí el tamaño y el tipo de parcela"
        />
      </CotizadorGrupo>

      {choice.scale === 'small' && (
        <>
          <CotizadorGrupo legend="Peso">
            {catalog.smallPets.bands.map((band) => (
              <CotizadorOpcion
                key={band.id}
                name="burial-small-band"
                checked={choice.smallBand === band.id}
                onSelect={() => onChange({ ...choice, smallBand: band.id })}
                title={band.label}
              />
            ))}
          </CotizadorGrupo>
          <CotizadorGrupo legend="Tipo de sepultura">
            <CotizadorOpcion
              name="burial-small-kind"
              checked={choice.smallKind === 'individual'}
              onSelect={() => onChange({ ...choice, smallKind: 'individual' })}
              title="Individual"
              detail={
                choice.smallBand
                  ? formatPrice(catalog.smallPets.individual[choice.smallBand] ?? 0)
                  : undefined
              }
            />
            <CotizadorOpcion
              name="burial-small-kind"
              checked={choice.smallKind === 'colectiva'}
              onSelect={() => onChange({ ...choice, smallKind: 'colectiva' })}
              title="Colectiva"
              detail={
                choice.smallBand
                  ? `${formatPrice(catalog.smallPets.colectiva[choice.smallBand] ?? 0)} · hasta 5 mascotas`
                  : 'Hasta 5 mascotas'
              }
            />
          </CotizadorGrupo>
        </>
      )}

      {choice.scale === 'standard' && (
        <>
          <CotizadorGrupo legend="Tipo de parcela">
            {plans.map((plan) => (
              <CotizadorOpcion
                key={plan.id}
                name="burial-plan"
                checked={choice.plan === plan.id}
                onSelect={() => onChange({ ...choice, plan: plan.id })}
                title={plan.name}
              />
            ))}
          </CotizadorGrupo>
          <CotizadorGrupo legend="Tamaño">
            {catalog.sizes.map((size) => {
              const price =
                choice.plan && size
                  ? burialPlanPrice(size, choice.plan)
                  : null
              return (
                <CotizadorOpcion
                  key={size.id}
                  name="burial-size"
                  checked={choice.size === size.id}
                  onSelect={() => onChange({ ...choice, size: size.id })}
                  title={size.name}
                  detail={
                    price
                      ? `${size.weightLabel} · ${formatPrice(price)}`
                      : size.weightLabel
                  }
                />
              )
            })}
          </CotizadorGrupo>
        </>
      )}

      <CotizadorResultado
        label={quote?.label}
        price={quote ? formatPrice(quote.price) : undefined}
        empty={
          choice.scale === 'small'
            ? 'Elegí el peso y el tipo de sepultura para ver el valor.'
            : choice.scale === 'standard'
              ? 'Elegí el tipo de parcela y el tamaño para ver el valor.'
              : 'Indicá si la mascota es pequeña para ver las opciones.'
        }
      />
    </div>
  )
}

export function burialChoiceSearch(choice: BurialQuoteChoice): string {
  const params = new URLSearchParams()
  if (choice.scale === 'small' && choice.smallBand && choice.smallKind) {
    params.set('chica', '1')
    params.set('tramo', choice.smallBand)
    params.set('tipo', choice.smallKind)
  }
  if (choice.scale === 'standard' && choice.plan && choice.size) {
    params.set('plan', choice.plan)
    params.set('tamano', choice.size)
  }
  const query = params.toString()
  return query ? `?${query}` : ''
}

export function burialChoiceFromSearch(
  catalog: BurialCatalog,
  params: URLSearchParams,
): BurialQuoteChoice {
  const empty: BurialQuoteChoice = {
    scale: '',
    plan: '',
    size: '',
    smallBand: '',
    smallKind: '',
  }
  if (params.get('chica') === '1') {
    const band = params.get('tramo') ?? ''
    const kind = params.get('tipo')
    return {
      ...empty,
      scale: 'small',
      smallBand: catalog.smallPets.bands.some((item) => item.id === band) ? band : '',
      smallKind: kind === 'individual' || kind === 'colectiva' ? kind : '',
    }
  }
  const plan = params.get('plan') ?? ''
  const size = params.get('tamano') ?? ''
  if (!plan && !size) return empty
  return {
    ...empty,
    scale: 'standard',
    plan: catalog.plans.some((item) => item.id === plan) ? plan : '',
    size: catalog.sizes.some((item) => item.id === size) ? size : '',
  }
}
