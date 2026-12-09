import { faqs } from '@jardin-amores/core'
import { CabeceraPagina } from '~/components/cabecera-pagina'
import { CierreContacto } from '~/components/cierre-contacto'
import { Preguntas } from '~/components/preguntas'
import { seo } from '~/seo'

export function meta() {
  return [
    ...seo({
      title: 'Preguntas frecuentes',
      description:
        'Qué hacer cuando fallece tu mascota, qué mascotas recibimos, cómo es el traslado, las visitas al parque y las formas de pago.',
      path: '/preguntas-frecuentes',
    }),
    {
      'script:ld+json': {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: faqs.map((faq) => ({
          '@type': 'Question',
          name: faq.question,
          acceptedAnswer: { '@type': 'Answer', text: faq.answer },
        })),
      },
    },
  ]
}

export default function PreguntasFrecuentes() {
  return (
    <>
      <CabeceraPagina
        title="Preguntas frecuentes"
        lead="Lo que más nos consultan las familias. Si no encontrás tu duda, escribinos."
      />
      <section className="pagina pb-24 lg:pb-36">
        <div className="max-w-4xl">
          <Preguntas items={faqs} />
        </div>
      </section>
      <CierreContacto />
    </>
  )
}
