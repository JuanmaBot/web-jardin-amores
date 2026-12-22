import { useEffect, useState } from 'react'
import { Link } from 'react-router'
import { formatPrice, type Order } from '@jardin-amores/core'
import { OrdersTable } from '../components/OrdersTable'
import { useRepoOutlet } from '../data/context'

export function Dashboard() {
  const { repos } = useRepoOutlet()
  const [allOrders, setAllOrders] = useState<Order[]>([])
  const [published, setPublished] = useState(0)

  useEffect(() => {
    void Promise.all([repos.orders.list(), repos.tributes.list()]).then(
      ([orders, tributes]) => {
        setAllOrders(orders)
        setPublished(tributes.length)
      },
    )
  }, [repos])

  const toCoordinate = allOrders.filter((order) => order.status === 'pagada')
  const scheduled = allOrders.filter((order) => order.status === 'coordinada')
  const collected = allOrders
    .filter((order) => !['pendiente_pago', 'cancelada'].includes(order.status))
    .reduce((sum, order) => sum + order.amount, 0)

  const summary = [
    { label: 'Pagadas, para coordinar', value: String(toCoordinate.length) },
    { label: 'Despedidas coordinadas', value: String(scheduled.length) },
    { label: 'Cobrado en servicios', value: formatPrice(collected) },
    { label: 'Homenajes publicados', value: String(published) },
  ]

  return (
    <>
      <h1 className="text-h2">Inicio</h1>
      <p className="mt-2 text-tinta-suave">
        {toCoordinate.length > 0
          ? 'Hay familias esperando tu llamado para coordinar.'
          : 'No hay órdenes esperando coordinación.'}
      </p>

      <dl className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {summary.map((item) => (
          <div key={item.label} className="rounded-xl border border-borde-suave bg-blanco p-5">
            <dt className="text-small text-tinta-suave">{item.label}</dt>
            <dd className="display mt-2 whitespace-nowrap text-[1.75rem] leading-tight text-bosque tabular-nums">
              {item.value}
            </dd>
          </div>
        ))}
      </dl>

      <div className="mt-12 flex items-baseline justify-between gap-4">
        <h2 className="text-h3">Últimas órdenes</h2>
        <Link to="/ordenes" className="enlace font-semibold">
          Ver todas
        </Link>
      </div>
      <div className="mt-4">
        <OrdersTable orders={allOrders.slice(0, 5)} />
      </div>
    </>
  )
}