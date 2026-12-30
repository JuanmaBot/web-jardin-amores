import { useEffect, useMemo, useState } from 'react'
import {
  orderStatusLabels,
  type Order,
  type OrderStatus,
} from '@jardin-amores/core'
import { SelectField, TextField } from '@jardin-amores/ui'
import { OrdersTable } from '../components/OrdersTable'
import { useRepoOutlet } from '../data/context'

const ALL = '' as const
const STATUSES = Object.keys(orderStatusLabels) as OrderStatus[]

function matchesFilter(order: Order, status: OrderStatus | typeof ALL, query: string) {
  const normalized = query.trim().toLowerCase()
  if (status && order.status !== status) return false
  if (!normalized) return true
  const haystack = [
    order.code,
    order.customer.name,
    order.customer.email,
    order.customer.phone,
    order.pet.name,
    order.serviceName,
  ]
    .join(' ')
    .toLowerCase()
  return haystack.includes(normalized)
}

export function Orders() {
  const { repos } = useRepoOutlet()
  const [list, setList] = useState<Order[]>([])
  const [status, setStatus] = useState<OrderStatus | typeof ALL>(ALL)
  const [query, setQuery] = useState('')

  useEffect(() => {
    void repos.orders.list().then(setList)
  }, [repos])

  const filtered = useMemo(
    () => list.filter((order) => matchesFilter(order, status, query)),
    [list, status, query],
  )

  return (
    <>
      <h1 className="text-h2">Órdenes</h1>
      <p className="mt-2 text-tinta-suave">
        Contrataciones de la web y su estado de pago y coordinación.
      </p>

      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:max-w-3xl">
        <TextField
          label="Buscar"
          name="q"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Código, familia, mascota o servicio"
        />
        <SelectField
          label="Estado"
          name="status"
          value={status}
          onChange={(event) =>
            setStatus(event.target.value as OrderStatus | typeof ALL)
          }
        >
          <option value={ALL}>Todos</option>
          {STATUSES.map((value) => (
            <option key={value} value={value}>
              {orderStatusLabels[value]}
            </option>
          ))}
        </SelectField>
      </div>

      <p className="mt-4 text-small text-tinta-suave">
        {filtered.length === list.length
          ? `${list.length} orden${list.length === 1 ? '' : 'es'}`
          : `${filtered.length} de ${list.length} órdenes`}
      </p>

      <div className="mt-4">
        <OrdersTable
          orders={filtered}
          emptyMessage={
            list.length === 0
              ? undefined
              : 'Ninguna orden coincide con el filtro.'
          }
        />
      </div>
    </>
  )
}