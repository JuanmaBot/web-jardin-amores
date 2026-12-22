import { Link } from 'react-router'
import {
  formatPrice,
  getRepositories,
  site,
  type PaymentStatus,
} from '@jardin-amores/core'
import { useSiteContact } from '~/site-contact'
import { buttonStyles, TalaMark } from '@jardin-amores/ui'
import { IconoWhatsApp } from '~/components/iconos'
import type { Route } from './+types/contratar-resultado'

export function meta() {
  return [
    { title: `Resultado del pago | ${site.name}` },
    { name: 'robots', content: 'noindex' },
  ]
}

export async function clientLoader({ request }: Route.ClientLoaderArgs) {
  const params = new URL(request.url).searchParams
  const estado = params.get('estado')
  const status: PaymentStatus =
    estado === 'approved' || estado === 'pending' ? estado : 'rejected'
  const repos = await getRepositories()
  const id = params.get('orden') ?? ''
  const order = id ? await repos.orders.get(id) : undefined
  return { order: order ?? null, status }
}
clientLoader.hydrate = true as const

export function HydrateFallback() {
  return <div className="min-h-dvh" />
}

const COPY: Record<PaymentStatus, { title: string; text: string }> = {
  approved: {
    title: 'Recibimos tu pago. Ya estamos con vos.',
    text: 'Te llamamos en las próximas horas para coordinar el traslado y la despedida. También te enviamos el comprobante por email.',
  },
  pending: {
    title: 'Tu pago está en proceso.',
    text: 'Mercado Pago todavía lo está confirmando. Apenas se acredite te avisamos por email. Mientras tanto, podés escribirnos para ir coordinando.',
  },
  rejected: {
    title: 'No pudimos procesar el pago.',
    text: 'No se hizo ningún cobro. Podés intentar de nuevo con otro medio de pago o escribirnos y lo resolvemos juntos.',
  },
}

export default function ContratarResultado({ loaderData }: Route.ComponentProps) {
  const contact = useSiteContact()
  const { order, status } = loaderData
  const copy = COPY[status]

  return (
    <div className="pagina flex min-h-[80dvh] flex-col items-start justify-center pb-24 pt-40">
      <TalaMark className="h-16 w-16 text-musgo" />
      <h1 className="mt-8 max-w-[18ch] text-h1">{copy.title}</h1>
      <p className="mt-6 max-w-[54ch] text-lead text-tinta-suave">{copy.text}</p>

      {order && (
        <dl className="mt-10 grid w-full max-w-xl gap-x-10 gap-y-4 border-y border-borde-suave py-6 sm:grid-cols-3">
          <div>
            <dt className="text-small text-tinta-suave">Orden</dt>
            <dd className="font-semibold tabular-nums">{order.code}</dd>
          </div>
          <div>
            <dt className="text-small text-tinta-suave">Servicio</dt>
            <dd className="font-semibold">{order.serviceName}</dd>
          </div>
          <div>
            <dt className="text-small text-tinta-suave">Importe</dt>
            <dd className="font-semibold tabular-nums">{formatPrice(order.amount)}</dd>
          </div>
        </dl>
      )}

      <div className="mt-10 flex flex-wrap gap-3">
        {status === 'rejected' && order ? (
          <Link to={`/pago-simulado?orden=${order.id}`} className={buttonStyles()}>
            Intentar el pago de nuevo
          </Link>
        ) : (
          <Link to="/" viewTransition className={buttonStyles()}>
            Volver al inicio
          </Link>
        )}
        <a
          href={contact.whatsappUrl(
            order ? `Hola, les escribo por la orden ${order.code}.` : undefined,
          )}
          target="_blank"
          rel="noreferrer"
          className={buttonStyles({ variant: 'secondary' })}
        >
          <IconoWhatsApp />
          Escribinos por WhatsApp
        </a>
      </div>
    </div>
  )
}
