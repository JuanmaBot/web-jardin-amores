import { useMemo, useState, type FormEvent } from 'react'
import { data, Link, redirect, useNavigate, useSearchParams } from 'react-router'
import {
  burialSizeForWeight,
  formatPrice,
  getRepositories,
  parseWeightKg,
  quoteBurial,
  quoteCremation,
  smallPetBandForWeight,
  type BurialPlanId,
  type CremationModalityId,
  type ServiceSelection,
  type SmallPetKind,
} from '@jardin-amores/core'
import {
  Button,
  SelectField,
  TextAreaField,
  TextField,
} from '@jardin-amores/ui'
import { CotizadorCremacion } from '~/components/cotizador-cremacion'
import { ogImageFromMatches, seo } from '~/seo'
import type { Route } from './+types/contratar'

export async function loader({ params }: Route.LoaderArgs) {
  const repos = await getRepositories()
  const service = await repos.services.getBySlug(params.servicio)
  if (!service) throw data(null, { status: 404 })
  if (!service.purchasable || service.comingSoon) {
    throw redirect(
      service.kind === 'plans'
        ? '/planes-previsionales'
        : `/servicios/${service.slug}`,
    )
  }
  return { service }
}

export function meta({ loaderData, matches }: Route.MetaArgs) {
  if (!loaderData) return [{ title: 'Servicio no encontrado' }]
  return seo({
    title: `Contratar ${loaderData.service.name}`,
    description: `Contratá online ${loaderData.service.name} y pagá con Mercado Pago.`,
    path: `/contratar/${loaderData.service.slug}`,
    image: ogImageFromMatches(matches),
    noindex: true,
  })
}

const radio =
  'flex min-h-14 cursor-pointer items-center gap-3 rounded-lg border border-borde bg-blanco px-4 has-checked:border-bosque has-checked:ring-2 has-checked:ring-bosque/25'

export default function Contratar({ loaderData }: Route.ComponentProps) {
  const { service } = loaderData
  const navigate = useNavigate()
  const [params] = useSearchParams()
  const [pickup, setPickup] = useState(true)
  const [sending, setSending] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [modality, setModality] = useState<CremationModalityId | ''>(
    params.get('modalidad') === 'individual' || params.get('modalidad') === 'colectiva'
      ? (params.get('modalidad') as CremationModalityId)
      : '',
  )
  const [weight, setWeight] = useState(params.get('peso') ?? '')
  const [burialPlan, setBurialPlan] = useState<BurialPlanId | ''>('')
  const [smallKind, setSmallKind] = useState<SmallPetKind | ''>('')

  const weightKg = parseWeightKg(weight)
  const selection = useMemo<ServiceSelection | undefined>(() => {
    if (service.catalog.kind === 'cremation' && modality && weightKg != null) {
      return { kind: 'cremation', modality, weightKg }
    }
    if (service.catalog.kind === 'burial' && weightKg != null) {
      const smallBand = smallPetBandForWeight(weightKg)
      const size = burialSizeForWeight(service.catalog, weightKg)
      if (smallBand && smallKind && weightKg <= 3 && !burialPlan) {
        return {
          kind: 'burial-small',
          weightKg,
          smallKind,
          band: smallBand,
        }
      }
      if (size && burialPlan) {
        return { kind: 'burial', weightKg, plan: burialPlan, size }
      }
    }
    return undefined
  }, [burialPlan, modality, service.catalog, smallKind, weightKg])

  const quotedAmount = useMemo(() => {
    if (service.catalog.kind === 'cremation' && modality && weightKg != null) {
      return quoteCremation(service.catalog, modality, weightKg)?.price ?? null
    }
    if (service.catalog.kind === 'burial' && selection && selection.kind !== 'cremation') {
      return quoteBurial(service.catalog, selection)?.price ?? null
    }
    return service.catalog.kind === 'simple' ? service.price : null
  }, [modality, selection, service, weightKg])

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (quotedAmount == null || (service.catalog.kind !== 'simple' && !selection)) {
      setError('Completá el peso y la opción para ver el precio antes de continuar.')
      return
    }
    const form = new FormData(event.currentTarget)
    const text = (name: string) => String(form.get(name) ?? '').trim()
    setSending(true)
    setError(null)
    try {
      const repos = await getRepositories()
      const order = await repos.orders.create({
        serviceId: service.id,
        customer: {
          name: text('name'),
          email: text('email'),
          phone: text('phone'),
        },
        pet: { name: text('petName'), species: text('species') },
        pickup: { needed: pickup, locality: pickup ? text('locality') : '' },
        notes: text('notes'),
        selection,
      })
      navigate(`/pago-simulado?orden=${order.id}`)
    } catch (caught) {
      setError(
        caught instanceof Error
          ? caught.message
          : 'No pudimos preparar la contratación.',
      )
    } finally {
      setSending(false)
    }
  }

  const burialCatalog = service.catalog.kind === 'burial' ? service.catalog : null
  const smallBand = weightKg != null ? smallPetBandForWeight(weightKg) : null
  const burialSize =
    burialCatalog && weightKg != null
      ? burialSizeForWeight(burialCatalog, weightKg)
      : null

  return (
    <div className="pagina grid gap-12 pb-24 pt-36 lg:grid-cols-12 lg:gap-16 lg:pb-36 lg:pt-44">
      <div className="lg:col-span-7">
        <p className="text-ui text-tinta-suave">
          <Link to={`/servicios/${service.slug}`} viewTransition className="enlace">
            Volver al servicio
          </Link>
        </p>
        <h1 className="mt-4 text-h1">Contratar el servicio</h1>
        <p className="mt-5 max-w-[52ch] text-tinta-suave">
          Completá estos datos y pasás al pago. Después te llamamos para
          coordinar todo lo demás. Los campos con{' '}
          <span className="text-terracota">*</span> son obligatorios.
        </p>

        <form onSubmit={onSubmit} className="mt-12 flex max-w-xl flex-col gap-14">
          {service.catalog.kind === 'cremation' && (
            <fieldset className="flex flex-col gap-6">
              <legend className="display mb-6 text-h3 text-bosque">
                Cotización
              </legend>
              <CotizadorCremacion
                catalog={service.catalog}
                modality={modality}
                weight={weight}
                onModality={setModality}
                onWeight={setWeight}
              />
            </fieldset>
          )}

          {burialCatalog && (
            <fieldset className="flex flex-col gap-6">
              <legend className="display mb-6 text-h3 text-bosque">
                Peso y plan
              </legend>
              <TextField
                label="Peso de la mascota (kg)"
                name="weight"
                inputMode="decimal"
                value={weight}
                onChange={(event) => {
                  setWeight(event.target.value)
                  setBurialPlan('')
                  setSmallKind('')
                }}
                required
              />
              {smallBand && (
                <div className="flex flex-col gap-3" role="radiogroup" aria-label="Sepultura para hasta 3 kilos">
                  <p className="text-small text-tinta-suave">
                    Hasta 3 kilos: tarifa de pequeñas mascotas.
                  </p>
                  <label className={radio}>
                    <input
                      type="radio"
                      name="small-kind"
                      checked={smallKind === 'individual'}
                      onChange={() => {
                        setSmallKind('individual')
                        setBurialPlan('')
                      }}
                      className="h-5 w-5 accent-bosque"
                    />
                    Individual · {formatPrice(burialCatalog.smallPets.individual[smallBand])}
                  </label>
                  <label className={radio}>
                    <input
                      type="radio"
                      name="small-kind"
                      checked={smallKind === 'colectiva'}
                      onChange={() => {
                        setSmallKind('colectiva')
                        setBurialPlan('')
                      }}
                      className="h-5 w-5 accent-bosque"
                    />
                    Colectiva · {formatPrice(burialCatalog.smallPets.colectiva[smallBand])}
                  </label>
                </div>
              )}
              {burialSize && (
                <div className="flex flex-col gap-3" role="radiogroup" aria-label="Plan de sepultura">
                  {weightKg === 3 && (
                    <p className="text-small text-tinta-suave">
                      Con 3 kilos también aplica la tabla Mini. Si corresponde,
                      elegí el plan de esa tabla.
                    </p>
                  )}
                  {burialCatalog.plans.map((plan) => {
                    const size = burialCatalog.sizes.find((row) => row.id === burialSize)
                    const price =
                      plan.id === 'A'
                        ? size?.shared
                        : plan.id === 'B'
                          ? size?.economic
                          : plan.id === 'C'
                            ? size?.standard
                            : size?.premium
                    return (
                      <label key={plan.id} className={radio}>
                        <input
                          type="radio"
                          name="burial-plan"
                          checked={burialPlan === plan.id}
                          onChange={() => {
                            setBurialPlan(plan.id)
                            setSmallKind('')
                          }}
                          className="h-5 w-5 accent-bosque"
                        />
                        {plan.name}
                        {price != null ? ` · ${formatPrice(price)}` : ''}
                      </label>
                    )
                  })}
                </div>
              )}
              {weightKg != null && !smallBand && !burialSize && (
                <p className="text-tinta-suave">
                  No hay un precio publicado para ese peso. Escribinos y lo vemos.
                </p>
              )}
            </fieldset>
          )}

          <fieldset className="flex flex-col gap-6">
            <legend className="display mb-6 text-h3 text-bosque">Tus datos</legend>
            <TextField label="Nombre y apellido" name="name" autoComplete="name" required />
            <TextField
              label="Email"
              name="email"
              type="email"
              autoComplete="email"
              hint="Te enviamos acá el comprobante."
              required
            />
            <TextField
              label="Teléfono"
              name="phone"
              type="tel"
              autoComplete="tel"
              hint="Con código de área. Te llamamos para coordinar."
              required
              className="max-w-xs"
            />
          </fieldset>

          <fieldset className="flex flex-col gap-6">
            <legend className="display mb-6 text-h3 text-bosque">Tu mascota</legend>
            <TextField label="Su nombre" name="petName" required className="max-w-sm" />
            <SelectField label="Qué mascota es" name="species" required defaultValue="" className="max-w-xs">
              <option value="" disabled>
                Elegí una opción
              </option>
              <option>Perro</option>
              <option>Gato</option>
              <option>Conejo</option>
              <option>Ave</option>
              <option>Otra mascota</option>
            </SelectField>
          </fieldset>

          <fieldset className="flex flex-col gap-6">
            <legend className="display mb-6 text-h3 text-bosque">Traslado</legend>
            <div className="flex flex-col gap-3" role="radiogroup" aria-label="Traslado">
              <label className={radio}>
                <input
                  type="radio"
                  name="pickup"
                  checked={pickup}
                  onChange={() => setPickup(true)}
                  className="h-5 w-5 accent-bosque"
                />
                Necesito que la retiren
              </label>
              <label className={radio}>
                <input
                  type="radio"
                  name="pickup"
                  checked={!pickup}
                  onChange={() => setPickup(false)}
                  className="h-5 w-5 accent-bosque"
                />
                La llevo yo al parque
              </label>
            </div>
            {pickup && (
              <TextField
                label="Barrio o localidad del retiro"
                name="locality"
                hint="El traslado se cotiza aparte. Te confirmamos el valor por teléfono."
                required
              />
            )}
          </fieldset>

          <TextAreaField
            label="Algo que quieras contarnos"
            name="notes"
            optional
            hint="Por ejemplo, si preferís un día u horario para la despedida."
          />

          <label className="flex items-start gap-3 text-ui">
            <input type="checkbox" required className="mt-0.5 h-5 w-5 shrink-0 accent-bosque" />
            <span>
              Leí y acepto los{' '}
              <Link to="/terminos" target="_blank" className="enlace">
                términos y condiciones
              </Link>
              . <span className="text-terracota">*</span>
            </span>
          </label>

          {error && (
            <p role="alert" className="font-semibold text-error">
              {error}
            </p>
          )}

          <div>
            <Button type="submit" disabled={sending}>
              {sending ? 'Preparando el pago…' : 'Continuar al pago'}
            </Button>
          </div>
        </form>
      </div>

      <aside className="lg:col-span-5">
        <div className="rounded-2xl bg-salvia-clara p-7 sm:p-10 lg:sticky lg:top-32">
          <h2 className="text-ui font-semibold text-tinta-suave [font-family:var(--font-sans)]">
            Tu contratación
          </h2>
          <p className="display mt-3 text-h2 text-bosque">{service.name}</p>
          <dl className="mt-8 flex flex-col gap-3 border-t border-bosque/25 pt-6">
            <div className="flex items-baseline justify-between gap-6">
              <dt>Servicio</dt>
              <dd className="tabular-nums">
                {quotedAmount != null ? formatPrice(quotedAmount) : 'A cotizar'}
              </dd>
            </div>
            <div className="flex items-baseline justify-between gap-6 text-tinta-suave">
              <dt>Traslado</dt>
              <dd>{pickup ? 'Se cotiza aparte' : 'No hace falta'}</dd>
            </div>
            <div className="mt-3 flex items-baseline justify-between gap-6 border-t border-bosque/25 pt-5">
              <dt className="font-semibold">Total a pagar ahora</dt>
              <dd className="display text-h3 text-bosque tabular-nums">
                {quotedAmount != null ? formatPrice(quotedAmount) : '—'}
              </dd>
            </div>
          </dl>
          <p className="mt-6 text-small text-tinta-suave">
            Pagás con Mercado Pago: tarjeta de crédito, débito o dinero en
            cuenta.
          </p>
        </div>
      </aside>
    </div>
  )
}
