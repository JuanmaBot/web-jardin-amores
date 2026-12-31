import { useState } from 'react'
import { Link } from 'react-router'
import {
  formatPrice,
  site,
  type PaymentStatus,
} from '@jardin-amores/core'
import { useSiteContact } from '~/site-contact'
import { BrandLockup, buttonStyles, Button } from '@jardin-amores/ui'
import { IconoWhatsApp } from '~/components/iconos'
import { verifyOrderPayment } from '~/mp-verify.server'
import type { Route } from './+types/contratar-resultado'

export function meta() {
  return [
    { title: `Resultado del pago | ${site.name}` },
    { name: 'robots', content: 'noindex' },
  ]
}

export async function loader({ request }: Route.LoaderArgs) {
  const url = new URL(request.url)
  const orderId = url.searchParams.get('orden') ?? ''
  const paymentId =
    url.searchParams.get('payment_id') ??
    url.searchParams.get('collection_id') ??
    ''

  if (!orderId) {
    return { order: null, status: 'rejected' as PaymentStatus }
  }

  const result = await verifyOrderPayment(orderId, paymentId || undefined)
  return { order: result.order, status: result.status }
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
  const [retrying, setRetrying] = useState(false)
  const [retryError, setRetryError] = useState<string | null>(null)

  async function retryPayment() {
    if (!order) return
    setRetrying(true)
    setRetryError(null)
    try {
      const preferenceResponse = await fetch('/api/mp/preference', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ orderId: order.id }),
      })
      const preference = (await preferenceResponse.json()) as {
        init_point?: string
        error?: string
      }
      if (!preferenceResponse.ok || !preference.init_point) {
        throw new Error(preference.error || 'No pudimos reabrir Mercado Pago.')
      }
      window.location.assign(preference.init_point)
    } catch (caught) {
      setRetryError(
        caught instanceof Error
          ? caught.message
          : 'No pudimos reabrir el pago.',
      )
      setRetrying(false)
    }
  }

  return (
    <div className="pagina flex min-h-[80dvh] flex-col items-center justify-center pb-24 pt-40 text-center">
      <BrandLockup className="h-40 w-auto max-w-full" />
      <h1 className="mt-8 max-w-[20ch] text-h1">{copy.title}</h1>
      <p className="mt-6 max-w-[46ch] text-lead text-tinta-suave">{copy.text}</p>

      {order && (
        <dl className="mt-10 grid w-full max-w-4xl gap-x-12 gap-y-6 border-y border-borde-suave py-8 sm:grid-cols-[minmax(7rem,auto)_minmax(0,1fr)_minmax(8rem,auto)]">
          <div>
            <dt className="text-small text-tinta-suave">Orden</dt>
            <dd className="mt-1 font-semibold tabular-nums">{order.code}</dd>
          </div>
          <div className="min-w-0">
            <dt className="text-small text-tinta-suave">Servicio</dt>
            <dd className="mt-1 font-semibold text-balance">{order.serviceName}</dd>
          </div>
          <div>
            <dt className="text-small text-tinta-suave">Importe</dt>
            <dd className="mt-1 font-semibold tabular-nums">{formatPrice(order.amount)}</dd>
          </div>
        </dl>
      )}

      {retryError && (
        <p role="alert" className="mt-6 font-semibold text-error">
          {retryError}
        </p>
      )}

      <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
        {status === 'rejected' && order ? (
          <Button
            onClick={() => void retryPayment()}
            disabled={retrying}
            aria-busy={retrying}
          >
            {retrying ? <span className="pago-espera" aria-hidden="true" /> : null}
            Pagar con Mercado Pago
          </Button>
        ) : (
          <Link to="/" viewTransition className={buttonStyles()}>
            Volver al inicio
          </Link>
        )}
        {retrying ? (
          <p role="status" aria-live="polite" className="w-full text-small text-tinta-suave">
            Abriendo Mercado Pago… No cierres esta página.
          </p>
        ) : null}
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
