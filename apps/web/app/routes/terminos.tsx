import { site } from '@jardin-amores/core'
import { Legal } from '~/components/legal'
import { useSiteContact } from '~/site-contact'
import { seo } from '~/seo'

export function meta() {
  return seo({
    title: 'Términos y condiciones',
    description: `Condiciones de contratación de los servicios de ${site.name}.`,
    path: '/terminos',
  })
}

export default function Terminos() {
  const contact = useSiteContact()
  return (
    <Legal
      title="Términos y condiciones"
      sections={[
        {
          title: 'Quiénes somos',
          paragraphs: [
            `${site.legalName} presta servicios de inhumación y cremación de mascotas en su predio de ${site.locality}, ${site.city}, provincia de ${site.province}.`,
          ],
        },
        {
          title: 'Contratación y pago',
          paragraphs: [
            'Los servicios se contratan desde este sitio y se pagan a través de Mercado Pago. El precio publicado es final y no incluye el traslado, que se cotiza aparte.',
            'La contratación queda confirmada cuando se acredita el pago.',
          ],
        },
        {
          title: 'Cancelaciones',
          paragraphs: [
            'Podés arrepentirte de la contratación dentro de los 10 días corridos, siempre que el servicio no se haya prestado, desde el botón de arrepentimiento.',
          ],
        },
        {
          title: 'Consultas y reclamos',
          paragraphs: [
            `Escribinos a ${contact.email}. También podés acudir a la Dirección Nacional de Defensa del Consumidor.`,
          ],
        },
      ]}
    />
  )
}
