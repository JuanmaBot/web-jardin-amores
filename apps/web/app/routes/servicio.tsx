import { data, Link } from 'react-router'
import {
  formatPrice,
  getRepositories,
  site,
  siteUrl,
  whatsappUrl,
} from '@jardin-amores/core'
import { buttonStyles } from '@jardin-amores/ui'
import { CierreContacto } from '~/components/cierre-contacto'
import { Foto } from '~/components/foto'
import { IconoCheck, IconoWhatsApp } from '~/components/iconos'
import { seo } from '~/seo'
import type { Route } from './+types/servicio'

const FOTOS: Record<string, { name: string; alt: string }> = {
  'inhumacion-individual': {
    name: 'predio-jardin',
    alt: 'Un rincón del parque con árboles jóvenes, flores silvestres y piedras de río',
  },
  'inhumacion-colectiva': {
    name: 'predio-sendero',
    alt: 'Un sendero de pasto bajo los árboles, con un banco de madera a un costado',
  },
  cremacion: {
    name: 'campo-atardecer',
    alt: 'Un árbol solitario en el campo al atardecer',
  },
}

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

export function meta({ loaderData }: Route.MetaArgs) {
  if (!loaderData) return [{ title: 'Servicio no encontrado' }]
  const { service } = loaderData
  return [
    ...seo({
      title: `${service.name} para mascotas`,
      description: service.summary,
      path: `/servicios/${service.slug}`,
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
  const foto = FOTOS[service.slug] ?? FOTOS['inhumacion-individual']
  const widths = foto.name === 'campo-atardecer' ? [800, 1400] : [640, 1200]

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
          <div className="mt-10 flex max-w-[58ch] flex-col gap-5 text-lead text-tinta">
            {service.description.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>

          <div className="grano relative mt-14 aspect-[16/10] overflow-hidden rounded-xl">
            <Foto
              name={foto.name}
              widths={widths}
              sizes="(min-width: 1024px) 55vw, 92vw"
              width={1200}
              height={750}
              alt={foto.alt}
            />
          </div>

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
        </div>

        <aside className="lg:col-span-5">
          <div className="rounded-2xl bg-salvia-clara p-7 sm:p-10 lg:sticky lg:top-32">
            <p className="text-ui text-tinta-suave">Precio final</p>
            <p className="display mt-1 text-h1 text-bosque tabular-nums">
              {formatPrice(service.price)}
            </p>
            <p className="mt-3 text-small text-tinta-suave">
              No incluye el traslado, que se cotiza aparte según la zona.
            </p>
            <div className="mt-8 flex flex-col gap-3">
              <Link
                to={`/contratar/${service.slug}`}
                viewTransition
                className={buttonStyles()}
              >
                Contratar este servicio
              </Link>
              <a
                href={whatsappUrl(`Hola, quiero consultar por ${service.name}.`)}
                target="_blank"
                rel="noreferrer"
                className={buttonStyles({ variant: 'secondary' })}
              >
                <IconoWhatsApp />
                Consultar por WhatsApp
              </a>
            </div>
            <p className="mt-6 text-small text-tinta-suave">
              Pagás con Mercado Pago. Después de contratar te llamamos para
              coordinar el traslado y la despedida.
            </p>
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
                  {formatPrice(other.price)}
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
