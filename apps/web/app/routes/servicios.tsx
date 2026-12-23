import { getRepositories } from '@jardin-amores/core'
import { useSiteContact } from '~/site-contact'
import { CabeceraPagina } from '~/components/cabecera-pagina'
import { CierreContacto } from '~/components/cierre-contacto'
import { Rama } from '~/components/rama'
import { ServiciosLista } from '~/components/servicios-lista'
import { ogImageFromMatches, seo } from '~/seo'
import type { Route } from './+types/servicios'

export async function loader() {
  const repos = await getRepositories()
  return { services: await repos.services.list() }
}

export function meta({ matches }: Route.MetaArgs) {
  return seo({
    title: 'Servicios y precios',
    description:
      'Cremación, sepultura y parque memorial, planes previsionales y compostaje ecológico para mascotas. Precios según peso y modalidad.',
    path: '/servicios',
    image: ogImageFromMatches(matches),
  })
}

export default function Servicios({ loaderData }: Route.ComponentProps) {
  const contact = useSiteContact()
  return (
    <>
      <CabeceraPagina
        title="Servicios y precios"
        lead="Cremación, sepultura en el parque memorial, planes previsionales y, más adelante, compostaje ecológico. Te acompañamos desde el primer mensaje."
      />

      <section className="pagina pb-24 lg:pb-36">
        <ServiciosLista services={loaderData.services} />
      </section>

      <section className="bg-papel-hondo">
        <div className="pagina grid gap-12 py-24 lg:grid-cols-12 lg:gap-8 lg:py-32">
          <div className="lg:col-span-7">
            <h2 className="text-h1">Lo que conviene saber</h2>
            <dl className="mt-12 grid gap-10 sm:grid-cols-2">
              {[
                [
                  'Qué mascotas recibimos',
                  'Perros y gatos, y también conejos, cobayos, hurones, aves y otras mascotas pequeñas y medianas.',
                ],
                [
                  'Traslado',
                  'Retiramos a tu mascota en la Ciudad de Buenos Aires y el AMBA. Se cotiza aparte según la zona y te lo confirmamos antes.',
                ],
                [
                  'Formas de pago',
                  'Con Mercado Pago desde esta web: tarjeta de crédito, débito o dinero en cuenta.',
                ],
                [
                  'Compostaje ecológico',
                  'Próximamente, por permisos legales. Debe realizarse mediante instalaciones y operadores habilitados.',
                ],
              ].map(([term, detail]) => (
                <div key={term} className="border-t border-bosque/25 pt-5">
                  <dt className="display text-h3 text-bosque">{term}</dt>
                  <dd className="mt-2 max-w-[40ch] text-tinta-suave">{detail}</dd>
                </div>
              ))}
            </dl>
            <p className="mt-12 text-tinta-suave">
              ¿Tenés un caso particular?{' '}
              <a
                href={contact.whatsappUrl('Hola, quiero consultar por un caso particular.')}
                target="_blank"
                rel="noreferrer"
                className="enlace font-semibold"
              >
                Consultanos por WhatsApp
              </a>
              .
            </p>
          </div>
          <div className="hidden justify-end lg:col-span-5 lg:flex">
            <Rama className="h-[28rem] w-auto text-musgo" />
          </div>
        </div>
      </section>

      <CierreContacto />
    </>
  )
}
