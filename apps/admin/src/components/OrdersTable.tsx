import { Link } from 'react-router'
import { formatPrice, formatShortDate, type Order } from '@jardin-amores/core'
import { StatusBadge } from './StatusBadge'

export function OrdersTable({
  orders,
  emptyMessage,
}: {
  orders: Order[]
  emptyMessage?: string
}) {
  if (orders.length === 0) {
    return (
      <p className="rounded-xl border border-borde-suave p-6 text-tinta-suave">
        {emptyMessage ??
          'Todavía no hay órdenes. Cuando alguien contrate desde la web, va a aparecer acá.'}
      </p>
    )
  }
  return (
    <div className="overflow-x-auto rounded-xl border border-borde-suave bg-blanco">
      <table className="w-full min-w-[42rem] border-collapse text-left">
        <thead>
          <tr className="border-b border-borde-suave text-small text-tinta-suave">
            <th scope="col" className="px-5 py-3 font-semibold">Orden</th>
            <th scope="col" className="px-5 py-3 font-semibold">Familia y mascota</th>
            <th scope="col" className="px-5 py-3 font-semibold">Servicio</th>
            <th scope="col" className="px-5 py-3 text-right font-semibold">Importe</th>
            <th scope="col" className="px-5 py-3 font-semibold">Estado</th>
          </tr>
        </thead>
        <tbody>
          {orders.map((order) => (
            <tr key={order.id} className="border-b border-borde-suave last:border-0">
              <td className="px-5 py-4 align-top">
                <Link to={`/ordenes/${order.id}`} className="enlace font-semibold tabular-nums">
                  {order.code}
                </Link>
                <p className="text-small text-tinta-suave tabular-nums">
                  {formatShortDate(order.createdAt)}
                </p>
              </td>
              <td className="px-5 py-4 align-top">
                {order.customer.name}
                <p className="text-small text-tinta-suave">
                  {order.pet.name}, {order.pet.species.toLowerCase()}
                </p>
              </td>
              <td className="px-5 py-4 align-top">{order.serviceName}</td>
              <td className="px-5 py-4 text-right align-top tabular-nums">
                {formatPrice(order.amount)}
              </td>
              <td className="px-5 py-4 align-top">
                <StatusBadge status={order.status} />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
