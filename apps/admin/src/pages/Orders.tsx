import { useEffect, useState } from 'react'
import type { Order } from '@jardin-amores/core'
import { OrdersTable } from '../components/OrdersTable'
import { useRepoOutlet } from '../data/context'

export function Orders() {
  const { repos } = useRepoOutlet()
  const [list, setList] = useState<Order[]>([])

  useEffect(() => {
    void repos.orders.list().then(setList)
  }, [repos])

  return (
    <>
      <h1 className="text-h2">Órdenes</h1>
      <p className="mt-2 text-tinta-suave">
        Contrataciones de la web y su estado de pago y coordinación.
      </p>
      <div className="mt-8">
        <OrdersTable orders={list} />
      </div>
    </>
  )
}