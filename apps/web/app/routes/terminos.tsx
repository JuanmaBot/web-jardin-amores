import { site } from '@jardin-amores/core'
import { Legal } from '~/components/legal'
import { useSiteContact } from '~/site-contact'
import { ogImageFromMatches, seo } from '~/seo'
import type { Route } from './+types/terminos'

export function meta({ matches }: Route.MetaArgs) {
  return seo({
    title: 'Términos y condiciones',
    description: `Condiciones de contratación de los servicios de ${site.name}.`,
    path: '/terminos',
    image: ogImageFromMatches(matches),
  })
}

export default function Terminos() {
  const contact = useSiteContact()
  return (
    <Legal
      title="Términos y condiciones"
      notice="Este texto es provisorio, para mostrar las condiciones que nos pasó el cliente. Todavía no lo revisó un abogado."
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
          title: 'Planes previsionales',
          paragraphs: [
            'Los planes se comercializan mediante un solo pago anual. Sólo aplican para CABA.',
            'Plan Individual: $50.000 por año. Cubre el servicio de sepultura del plan económico o cremación sin devolución de cenizas hasta 20 kilos, sin límite de edad.',
            'Plan Familiar, para más de dos mascotas: $300.000 en un solo pago. Cubre el servicio de sepultura del plan premium o cremación sin devolución de cenizas hasta 20 kilos, por un año y medio. Si fallece una mascota de menos de 10 kilos, se cubre adicional otra mascota con el plan previsional anterior, sin límite de edad y por un año, sin carencia.',
            'La mascota afiliada debe estar viva. No hay exclusión por salud, peso ni edad.',
            'El contrato se formaliza en 72 horas hábiles. Después se pueden solicitar los servicios.',
            'La carencia rige solo el primer año. Si el fallecimiento ocurre en el primer semestre, se abona un extra equivalente a dos veces el valor anual. Si ocurre en el segundo semestre, se abona un extra equivalente a una vez el valor anual. En ambos casos, ese extra se suma al pago inicial del plan.',
            'Se puede renovar y pagar cada año para mantener la continuidad y superar las carencias del primer año.',
            'Desde la renovación del segundo año de afiliación, si el contrato está vigente, no hay carencias: el servicio se cumple al 100 % sin pagos adicionales.',
            'El pago puede ser electrónico o en efectivo en las oficinas.',
            'El plan no es transferible. El contrato va a nombre del propietario y de la mascota.',
            'El servicio funerario está garantizado y respaldado por el contrato.',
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
