import { orders } from '@jardin-amores/core'
import { OrdersTable } from '../components/OrdersTable'

export function Orders() {
  return (
    <>
      <h1 className="text-h2">Órdenes</h1>
      <p className="mt-2 text-tinta-suave">
        Todas las contrataciones hechas desde la web, de la más nueva a la más
        vieja.
      </p>
      <div className="mt-8">
        <OrdersTable orders={orders.list()} />
      </div>
    </>
  )
}
