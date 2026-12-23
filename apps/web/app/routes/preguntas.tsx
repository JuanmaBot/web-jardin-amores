import { getRepositories } from '@jardin-amores/core'
import { CabeceraPagina } from '~/components/cabecera-pagina'
import { CierreContacto } from '~/components/cierre-contacto'
import { Preguntas } from '~/components/preguntas'
import { ogImageFromMatches, seo } from '~/seo'
import type { Route } from './+types/preguntas'

export async function loader() {
  const repos = await getRepositories()
  return { faqs: await repos.faqs.list() }
}

export function meta({ loaderData, matches }: Route.MetaArgs) {
  const items = loaderData?.faqs ?? []
  return [
    ...seo({
      title: 'Preguntas frecuentes',
      description:
        'Qué hacer cuando fallece tu mascota, qué mascotas recibimos, cómo es el traslado, las visitas al parque y las formas de pago.',
      path: '/preguntas-frecuentes',
      image: ogImageFromMatches(matches),
    }),
    {
      'script:ld+json': {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: items.map((faq) => ({
          '@type': 'Question',
          name: faq.question,
          acceptedAnswer: { '@type': 'Answer', text: faq.answer },
        })),
      },
    },
  ]
}

export default function PreguntasFrecuentes({ loaderData }: Route.ComponentProps) {
  return (
    <>
      <CabeceraPagina
        title="Preguntas frecuentes"
        lead="Lo que más nos consultan las familias. Si no encontrás tu duda, escribinos."
      />
      <section className="pagina pb-24 lg:pb-36">
        <div className="max-w-4xl">
          <Preguntas items={loaderData.faqs} />
        </div>
      </section>
      <CierreContacto />
    </>
  )
}