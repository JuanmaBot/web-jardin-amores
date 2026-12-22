import { useState, type FormEvent } from 'react'
import { data, Link, useNavigate } from 'react-router'
import { formatPrice, getRepositories } from '@jardin-amores/core'
import {
  Button,
  SelectField,
  TextAreaField,
  TextField,
} from '@jardin-amores/ui'
import { seo } from '~/seo'
import type { Route } from './+types/contratar'

export async function loader({ params }: Route.LoaderArgs) {
  const repos = await getRepositories()
  const service = await repos.services.getBySlug(params.servicio)
  if (!service) throw data(null, { status: 404 })
  return { service }
}

export function meta({ loaderData }: Route.MetaArgs) {
  if (!loaderData) return [{ title: 'Servicio no encontrado' }]
  return seo({
    title: `Contratar ${loaderData.service.name}`,
    description: `Contratá online ${loaderData.service.name} y pagá con Mercado Pago.`,
    path: `/contratar/${loaderData.service.slug}`,
    noindex: true,
  })
}

const radio =
  'flex min-h-14 cursor-pointer items-center gap-3 rounded-lg border border-borde bg-blanco px-4 has-checked:border-bosque has-checked:ring-2 has-checked:ring-bosque/25'

export default function Contratar({ loaderData }: Route.ComponentProps) {
  const { service } = loaderData
  const navigate = useNavigate()
  const [pickup, setPickup] = useState(true)
  const [sending, setSending] = useState(false)

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = new FormData(event.currentTarget)
    const text = (name: string) => String(form.get(name) ?? '').trim()
    setSending(true)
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
      })
      navigate(`/pago-simulado?orden=${order.id}`)
    } finally {
      setSending(false)
    }
  }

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
              <dd className="tabular-nums">{formatPrice(service.price)}</dd>
            </div>
            <div className="flex items-baseline justify-between gap-6 text-tinta-suave">
              <dt>Traslado</dt>
              <dd>{pickup ? 'Se cotiza aparte' : 'No hace falta'}</dd>
            </div>
            <div className="mt-3 flex items-baseline justify-between gap-6 border-t border-bosque/25 pt-5">
              <dt className="font-semibold">Total a pagar ahora</dt>
              <dd className="display text-h3 text-bosque tabular-nums">
                {formatPrice(service.price)}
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
