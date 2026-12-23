import { site } from '@jardin-amores/core'
import { Legal } from '~/components/legal'
import { useSiteContact } from '~/site-contact'
import { ogImageFromMatches, seo } from '~/seo'
import type { Route } from './+types/privacidad'

export function meta({ matches }: Route.MetaArgs) {
  return seo({
    title: 'Política de privacidad',
    description: `Cómo ${site.name} usa y protege tus datos personales.`,
    path: '/privacidad',
    image: ogImageFromMatches(matches),
  })
}

export default function Privacidad() {
  const contact = useSiteContact()
  return (
    <Legal
      title="Política de privacidad"
      sections={[
        {
          title: 'Qué datos pedimos',
          paragraphs: [
            'Tu nombre, email y teléfono, y los datos de tu mascota que nos des al contratar un servicio o al escribirnos.',
          ],
        },
        {
          title: 'Para qué los usamos',
          paragraphs: [
            'Para prestar el servicio, coordinar el traslado y la despedida, y enviarte el comprobante. No los compartimos con terceros, salvo con el procesador de pagos.',
          ],
        },
        {
          title: 'Homenajes',
          paragraphs: [
            'Las fotos y los textos de un homenaje se publican solo con tu autorización. Podés pedir que lo modifiquemos o lo quitemos cuando quieras.',
          ],
        },
        {
          title: 'Tus derechos',
          paragraphs: [
            `Podés pedir acceso, corrección o eliminación de tus datos escribiendo a ${contact.email}, según la Ley 25.326 de Protección de Datos Personales.`,
          ],
        },
      ]}
    />
  )
}
