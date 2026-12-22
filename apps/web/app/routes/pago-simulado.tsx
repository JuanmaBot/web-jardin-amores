import { Link, useNavigate } from 'react-router'
import {
  formatPrice,
  getRepositories,
  site,
  type PaymentStatus,
} from '@jardin-amores/core'
import { Button } from '@jardin-amores/ui'
import type { Route } from './+types/pago-simulado'

/**
 * Pantalla que ocupa el lugar del checkout de Mercado Pago en la demo.
 * Cuando se integre el pago real, esta ruta desaparece.
 */
export function meta() {
  return [{ title: 'Pago simulado' }, { name: 'robots', content: 'noindex' }]
}

export async function clientLoader({ request }: Route.ClientLoaderArgs) {
  const id = new URL(request.url).searchParams.get('orden') ?? ''
  const repos = await getRepositories()
  const order = id ? await repos.orders.get(id) : undefined
  return { order: order ?? null }
}
clientLoader.hydrate = true as const

export function HydrateFallback() {
  return <p className="p-10 text-tinta-suave">Cargando el pago…</p>
}

export default function PagoSimulado({ loaderData }: Route.ComponentProps) {
  const { order } = loaderData
  const navigate = useNavigate()

  if (!order) {
    return (
      <main className="mx-auto flex min-h-dvh max-w-md flex-col justify-center gap-5 p-6">
        <h1 className="text-h2">No encontramos esa orden</h1>
        <Link to="/servicios" className="enlace">
          Volver a los servicios
        </Link>
      </main>
    )
  }

  function finish(status: PaymentStatus) {
    if (!order) return
    void (async () => {
      if (status === 'approved') {
        const repos = await getRepositories()
        await repos.orders.update(order.id, {
          status: 'pagada',
          paymentId: `demo-${Date.now().toString(36)}`,
        })
      }
      navigate(`/contratar/resultado?orden=${order.id}&estado=${status}`)
    })()
  }

  return (
    <main className="flex min-h-dvh items-center justify-center bg-papel-hondo p-5">
      <div className="w-full max-w-md rounded-2xl bg-blanco p-7 shadow-suave sm:p-9">
        <p className="rounded-lg bg-fruto/30 px-4 py-3 text-small text-tinta">
          Pago simulado para la demo. Acá va a estar el checkout de Mercado
          Pago; no se cobra nada.
        </p>
        <h1 className="mt-7 text-h3">{site.name}</h1>
        <p className="mt-1 text-tinta-suave">
          {order.serviceName}, orden {order.code}
        </p>
        <p className="display mt-6 text-h1 text-bosque tabular-nums">
          {formatPrice(order.amount)}
        </p>
        <div className="mt-8 flex flex-col gap-3">
          <Button onClick={() => finish('approved')}>Simular pago aprobado</Button>
          <Button variant="secondary" onClick={() => finish('pending')}>
            Simular pago pendiente
          </Button>
          <Button variant="secondary" onClick={() => finish('rejected')}>
            Simular pago rechazado
          </Button>
        </div>
      </div>
    </main>
  )
}
