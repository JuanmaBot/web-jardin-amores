import { Link } from 'react-router'
import { formatPrice, getRepositories, PLANS_CATALOG } from '@jardin-amores/core'
import { buttonStyles } from '@jardin-amores/ui'
import { CierreContacto } from '~/components/cierre-contacto'
import { SitioFoto } from '~/components/sitio-foto'
import { ogImageFromMatches, seo } from '~/seo'
import type { Route } from './+types/planes'

export async function loader() {
  const repos = await getRepositories()
  const service = await repos.services.getBySlug('planes-previsionales')
  const catalog =
    service?.catalog.kind === 'plans' ? service.catalog : PLANS_CATALOG
  return { catalog }
}

export function meta({ matches }: Route.MetaArgs) {
  return seo({
    title: 'Planes previsionales para mascotas',
    description:
      'Plan Individual a $50.000 por año y Plan Familiar a $300.000. Sólo aplican para CABA.',
    path: '/planes-previsionales',
    image: ogImageFromMatches(matches),
  })
}

export default function Planes({ loaderData }: Route.ComponentProps) {
  const { catalog } = loaderData

  return (
    <>
      <section className="relative isolate overflow-hidden bg-bosque text-papel">
        <div className="grano absolute inset-x-0 bottom-0 -z-10 h-[27rem] md:inset-0 md:h-auto">
          <SitioFoto
            slot="campo-atardecer"
            widths={[800, 1400]}
            sizes="100vw"
            width={1400}
            height={788}
            priority
            alt=""
            className="object-[72%_100%] md:object-[70%_60%]"
          />
          <div className="absolute inset-0 bg-linear-to-b from-bosque via-bosque/45 via-40% to-bosque/0 md:bg-linear-to-r md:from-bosque/90 md:via-bosque/55 md:via-50% md:to-bosque/10" />
        </div>
        <div className="pagina pb-72 pt-36 md:pb-24 md:pt-40 lg:pb-40 lg:pt-56">
          <p className="inline-flex rounded-full border border-papel/50 px-4 py-1.5 text-small font-semibold">
            Sólo CABA
          </p>
          <h1 className="mt-6 max-w-[13ch] text-display text-papel">
            Dejar todo resuelto, con tiempo
          </h1>
          <p className="mt-7 max-w-[46ch] text-lead text-papel/90">
            Planes previsionales para cubrir la despedida de tu mascota con
            anticipación. Se comercializan mediante un solo pago anual.
          </p>
        </div>
      </section>

      <section className="pagina py-24 lg:py-36">
        <h2 className="max-w-[16ch] text-h1">Los planes</h2>
        <div className="mt-14 grid gap-10 lg:grid-cols-2">
          {[catalog.individual, catalog.family].map((plan) => (
            <article key={plan.name} className="border-t border-bosque/25 pt-6">
              <h3 className="text-h2">{plan.name}</h3>
              <p className="display mt-4 text-h1 text-bosque tabular-nums">
                {formatPrice(plan.price)}
              </p>
              <p className="mt-2 text-tinta-suave">{plan.billing}</p>
              <ul className="mt-6 flex flex-col gap-3 text-tinta-suave">
                {plan.coverage.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>

      <section className="bg-papel-hondo">
        <div className="pagina py-24 lg:py-32">
          <h2 className="text-h1">Términos de los planes</h2>
          <ul className="mt-10 flex max-w-[62ch] flex-col gap-4 text-tinta-suave">
            {catalog.terms.map((term) => (
              <li key={term}>{term}</li>
            ))}
          </ul>
          <p className="mt-10">
            <Link to="/terminos" className="enlace font-semibold">
              Ver términos y condiciones
            </Link>
          </p>
          <div className="mt-10">
            <Link to="/contacto" className={buttonStyles()}>
              Consultar por un plan
            </Link>
          </div>
        </div>
      </section>

      <CierreContacto
        title="¿Preferís hablarlo?"
        text="Si querés afiliar a tu mascota o tenés dudas sobre la cobertura, escribinos. Te contamos todo sin compromiso."
      />
    </>
  )
}
