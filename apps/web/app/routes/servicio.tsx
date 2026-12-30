import { useState } from 'react'
import { data, Link } from 'react-router'
import {
  formatPrice,
  getRepositories,
  quoteCremation,
  servicePriceLabel,
  site,
  siteUrl,
  type CremationModalityId,
} from '@jardin-amores/core'
import { useSiteContact } from '~/site-contact'
import { buttonStyles } from '@jardin-amores/ui'
import { CierreContacto } from '~/components/cierre-contacto'
import { CotizadorCremacion } from '~/components/cotizador-cremacion'
import {
  burialChoiceSearch,
  burialQuoteFromChoice,
  CotizadorSepultura,
  emptyBurialChoice,
  type BurialQuoteChoice,
} from '~/components/cotizador-sepultura'
import { MatrizCremacion } from '~/components/matriz-cremacion'
import { MatrizSepultura } from '~/components/matriz-sepultura'
import { ServicioFoto } from '~/components/servicio-foto'
import { IconoCheck, IconoWhatsApp } from '~/components/iconos'
import { usePanelLateralSticky } from '~/components/use-panel-lateral-sticky'
import { ogImageFromMatches, seo } from '~/seo'
import type { Route } from './+types/servicio'

export async function loader({ params }: Route.LoaderArgs) {
  const repos = await getRepositories()
  const service = await repos.services.getBySlug(params.slug)
  if (!service) throw data(null, { status: 404 })
  const all = await repos.services.list()
  return {
    service,
    others: all.filter((item) => item.id !== service.id),
  }
}

export function meta({ loaderData, matches }: Route.MetaArgs) {
  if (!loaderData) return [{ title: 'Servicio no encontrado' }]
  const { service } = loaderData
  return [
    ...seo({
      title: `${service.name} para mascotas`,
      description: service.summary,
      path: `/servicios/${service.slug}`,
      image: ogImageFromMatches(matches),
    }),
    {
      'script:ld+json': {
        '@context': 'https://schema.org',
        '@type': 'Service',
        name: service.name,
        description: service.summary,
        provider: { '@type': 'LocalBusiness', name: site.name },
        areaServed: site.serviceArea,
        url: siteUrl(`/servicios/${service.slug}`),
        offers: {
          '@type': 'Offer',
          price: service.price,
          priceCurrency: 'ARS',
        },
      },
    },
  ]
}

export default function Servicio({ loaderData }: Route.ComponentProps) {
  const { service, others } = loaderData
  const contact = useSiteContact()
  const [modality, setModality] = useState<CremationModalityId | ''>('')
  const [cremationWeightKg, setCremationWeightKg] = useState<number | null>(null)
  const [burialChoice, setBurialChoice] = useState<BurialQuoteChoice>(emptyBurialChoice)
  const cremationQuote =
    service.catalog.kind === 'cremation' && modality && cremationWeightKg != null
      ? quoteCremation(service.catalog, modality, cremationWeightKg)
      : null
  const burialQuote =
    service.catalog.kind === 'burial'
      ? burialQuoteFromChoice(service.catalog, burialChoice)
      : null

  const contratarTo =
    service.catalog.kind === 'cremation' && cremationQuote && modality && cremationWeightKg != null
      ? `/contratar/${service.slug}?modalidad=${modality}&peso=${cremationWeightKg}`
      : service.catalog.kind === 'burial' && burialQuote
        ? `/contratar/${service.slug}${burialChoiceSearch(burialChoice)}`
        : `/contratar/${service.slug}`

  const panelRef = usePanelLateralSticky()

  return (
    <>
      <article className="pagina grid gap-14 pb-24 pt-36 lg:grid-cols-12 lg:gap-16 lg:pb-36 lg:pt-48">
        <div className="lg:col-span-7">
          <p className="text-ui text-tinta-suave">
            <Link to="/servicios" viewTransition className="enlace">
              Servicios
            </Link>
          </p>
          <h1 className="mt-4 text-display">{service.name}</h1>
          {service.comingSoon && (
            <p className="mt-5 inline-flex items-center rounded-full border border-bosque/30 px-4 py-1.5 text-[0.875rem] font-semibold">
              Próximamente
            </p>
          )}
          <div className="mt-10 flex max-w-[58ch] flex-col gap-5 text-lead text-tinta">
            {service.description.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>

          <div className="grano relative mt-14 aspect-[16/10] overflow-hidden rounded-xl">
            <ServicioFoto service={service} />
          </div>

          {service.catalog.kind === 'burial' && (
            <div className="mt-16">
              <MatrizSepultura catalog={service.catalog} />
              <div className="mt-16 flex flex-col gap-10">
                {service.catalog.plans.map((plan) => (
                  <section key={plan.id}>
                    <h2 className="text-h2">{plan.name}</h2>
                    <ul className="mt-6 border-t border-borde-suave">
                      {plan.includes.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-4 border-b border-borde-suave py-4"
                        >
                          <IconoCheck className="mt-1 shrink-0 text-musgo" />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </section>
                ))}
              </div>
            </div>
          )}

          {service.catalog.kind === 'cremation' && (
            <div className="mt-16">
              <MatrizCremacion catalog={service.catalog} />
              <div className="mt-16 flex flex-col gap-10">
                {service.catalog.modalities.map((modality) => (
                  <section key={modality.id}>
                    <h2 className="text-h2">{modality.name}</h2>
                    <ul className="mt-6 border-t border-borde-suave">
                      {modality.includes.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-4 border-b border-borde-suave py-4"
                        >
                          <IconoCheck className="mt-1 shrink-0 text-musgo" />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </section>
                ))}
              </div>
            </div>
          )}

          {service.catalog.kind !== 'burial' &&
            service.catalog.kind !== 'cremation' && (
            <>
              <h2 className="mt-16 text-h2">Qué incluye</h2>
              <ul className="mt-6 border-t border-borde-suave">
                {service.includes.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-4 border-b border-borde-suave py-4"
                  >
                    <IconoCheck className="mt-1 shrink-0 text-musgo" />
                    {item}
                  </li>
                ))}
              </ul>
            </>
          )}

          {service.catalog.kind === 'plans' && (
            <div className="mt-16 flex flex-col gap-10">
              {[service.catalog.individual, service.catalog.family].map((plan) => (
                <section key={plan.name}>
                  <h2 className="text-h2">{plan.name}</h2>
                  <p className="display mt-3 text-h3 text-bosque tabular-nums">
                    {formatPrice(plan.price)}
                  </p>
                  <p className="mt-1 text-tinta-suave">{plan.billing}</p>
                  <ul className="mt-6 border-t border-borde-suave">
                    {plan.coverage.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-4 border-b border-borde-suave py-4"
                      >
                        <IconoCheck className="mt-1 shrink-0 text-musgo" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </section>
              ))}
            </div>
          )}

          {service.catalog.kind === 'composting' && (
            <p className="mt-8 max-w-[58ch] text-tinta-suave">
              {service.catalog.requirement}
            </p>
          )}
        </div>

        <aside className="lg:col-span-5">
          <div
            ref={panelRef}
            className="panel-lateral rounded-2xl bg-salvia-clara p-7 sm:p-10"
          >
            {service.catalog.kind === 'cremation' ? (
              <>
                <h2 className="text-h3">Cotizá la cremación</h2>
                <div className="mt-6">
                  <CotizadorCremacion
                    catalog={service.catalog}
                    modality={modality}
                    weightKg={cremationWeightKg}
                    onModality={setModality}
                    onWeightKg={setCremationWeightKg}
                  />
                </div>
              </>
            ) : service.catalog.kind === 'burial' ? (
              <>
                <h2 className="text-h3">Cotizá la sepultura</h2>
                <div className="mt-6">
                  <CotizadorSepultura
                    catalog={service.catalog}
                    choice={burialChoice}
                    onChange={setBurialChoice}
                  />
                </div>
              </>
            ) : (
              <>
                <p className="text-ui text-tinta-suave">
                  {service.comingSoon ? 'Disponibilidad' : 'Precio'}
                </p>
                <p
                  className={
                    service.comingSoon
                      ? 'display mt-1 text-h2 text-bosque'
                      : 'display mt-1 text-h1 text-bosque tabular-nums'
                  }
                >
                  {servicePriceLabel(service)}
                </p>
              </>
            )}
            <p className="mt-3 text-small text-tinta-suave">
              {service.kind === 'plans'
                ? 'Los planes sólo aplican para CABA.'
                : 'No incluye el traslado, que se cotiza aparte según la zona.'}
            </p>
            <div className="mt-8 flex flex-col gap-3">
              {service.purchasable && !service.comingSoon ? (
                <Link
                  to={contratarTo}
                  viewTransition
                  className={buttonStyles()}
                >
                  Contratar este servicio
                </Link>
              ) : service.kind === 'plans' ? (
                <Link
                  to="/planes-previsionales"
                  viewTransition
                  className={buttonStyles()}
                >
                  Ver los planes
                </Link>
              ) : (
                <p className="text-tinta-suave">
                  Todavía no se puede contratar. Te avisamos cuando esté
                  disponible.
                </p>
              )}
              <a
                href={contact.whatsappUrl(`Hola, quiero consultar por ${service.name}.`)}
                target="_blank"
                rel="noreferrer"
                className={buttonStyles({ variant: 'secondary' })}
              >
                <IconoWhatsApp />
                Consultar por WhatsApp
              </a>
            </div>
          </div>
        </aside>
      </article>

      <section className="pagina border-t border-borde-suave py-20 lg:py-28">
        <h2 className="text-h2">Otras formas de despedirlos</h2>
        <ul className="mt-8 grid gap-8 md:grid-cols-2">
          {others.map((other) => (
            <li key={other.id}>
              <Link
                to={`/servicios/${other.slug}`}
                viewTransition
                className="group block border-t border-bosque/25 pt-5 no-underline"
              >
                <h3 className="text-h3">
                  <span className="enlace">{other.name}</span>
                </h3>
                <p className="mt-2 max-w-[44ch] text-tinta-suave">
                  {other.summary}
                </p>
                <p className="display mt-3 text-h3 text-bosque tabular-nums">
                  {servicePriceLabel(other)}
                </p>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <CierreContacto />
    </>
  )
}
