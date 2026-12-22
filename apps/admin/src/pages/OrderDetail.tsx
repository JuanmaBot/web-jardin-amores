import { useEffect, useState, type FormEvent } from 'react'
import { Link, useParams } from 'react-router'
import {
  formatDate,
  formatPrice,
  orderStatusLabels,
  type Order,
  type OrderStatus,
} from '@jardin-amores/core'
import { Button, SelectField, TextField } from '@jardin-amores/ui'
import { StatusBadge } from '../components/StatusBadge'
import { useRepoOutlet } from '../data/context'

const STATUSES = Object.keys(orderStatusLabels) as OrderStatus[]

export function OrderDetail() {
  const { id = '' } = useParams()
  const { repos, reload } = useRepoOutlet()
  const [order, setOrder] = useState<Order | undefined>()

  useEffect(() => {
    void repos.orders.get(id).then(setOrder)
  }, [repos, id])

  if (order === undefined) {
    return <p className="text-tinta-suave">Cargando orden…</p>
  }

  if (!order) {
    return (
      <>
        <h1 className="text-h2">No encontramos esa orden</h1>
        <Link to="/ordenes" className="enlace mt-4 inline-block">
          Volver a las órdenes
        </Link>
      </>
    )
  }

  async function addCharge(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = new FormData(event.currentTarget)
    const amount = Number(form.get('amount'))
    const current = order
    if (!current || !amount) return
    await repos.orders.addCharge(current.id, String(form.get('concept')), amount)
    event.currentTarget.reset()
    const next = await repos.orders.get(current.id)
    setOrder(next)
    reload()
  }

  return (
    <>
      <p className="text-small">
        <Link to="/ordenes" className="enlace">
          Órdenes
        </Link>
      </p>
      <div className="mt-3 flex flex-wrap items-center gap-4">
        <h1 className="text-h2 tabular-nums">Orden {order.code}</h1>
        <StatusBadge status={order.status} />
      </div>
      <p className="mt-1 text-tinta-suave">
        Contratada el {formatDate(order.createdAt)}
      </p>

      <div className="mt-8 grid gap-6 lg:grid-cols-2">
        <section className="rounded-xl border border-borde-suave bg-blanco p-6">
          <h2 className="text-h3">Familia</h2>
          <dl className="mt-4 flex flex-col gap-3">
            <div>
              <dt className="text-small text-tinta-suave">Nombre</dt>
              <dd>{order.customer.name}</dd>
            </div>
            <div>
              <dt className="text-small text-tinta-suave">Teléfono</dt>
              <dd>
                <a href={`tel:${order.customer.phone}`} className="enlace">
                  {order.customer.phone}
                </a>
              </dd>
            </div>
            <div>
              <dt className="text-small text-tinta-suave">Email</dt>
              <dd>
                <a href={`mailto:${order.customer.email}`} className="enlace break-all">
                  {order.customer.email}
                </a>
              </dd>
            </div>
          </dl>
        </section>

        <section className="rounded-xl border border-borde-suave bg-blanco p-6">
          <h2 className="text-h3">Servicio</h2>
          <dl className="mt-4 flex flex-col gap-3">
            <div>
              <dt className="text-small text-tinta-suave">Mascota</dt>
              <dd>
                {order.pet.name}, {order.pet.species.toLowerCase()}
              </dd>
            </div>
            <div>
              <dt className="text-small text-tinta-suave">Servicio</dt>
              <dd>
                {order.serviceName}, {formatPrice(order.amount)}
              </dd>
            </div>
            <div>
              <dt className="text-small text-tinta-suave">Traslado</dt>
              <dd>
                {order.pickup.needed
                  ? `Retirar en ${order.pickup.locality}`
                  : 'La familia la lleva al parque'}
              </dd>
            </div>
            {order.notes && (
              <div>
                <dt className="text-small text-tinta-suave">Nota de la familia</dt>
                <dd>{order.notes}</dd>
              </div>
            )}
          </dl>
        </section>
      </div>

      <section className="mt-6 rounded-xl border border-borde-suave bg-blanco p-6">
        <h2 className="text-h3">Estado de la orden</h2>
        <SelectField
          label="Cambiar el estado"
          value={order.status}
          onChange={(event) => {
            void (async () => {
              await repos.orders.setStatus(
                order.id,
                event.target.value as OrderStatus,
              )
              const next = await repos.orders.get(order.id)
              setOrder(next)
              reload()
            })()
          }}
          className="mt-4 max-w-xs"
        >
          {STATUSES.map((status) => (
            <option key={status} value={status}>
              {orderStatusLabels[status]}
            </option>
          ))}
        </SelectField>
      </section>

      <section className="mt-6 rounded-xl border border-borde-suave bg-blanco p-6">
        <h2 className="text-h3">Cargos adicionales</h2>
        <p className="mt-2 text-small text-tinta-suave">
          Por ejemplo el traslado. Generás un link de pago y se lo enviás a la
          familia.
        </p>
        <ul className="mt-4 flex flex-col gap-2">
          {order.charges.map((charge) => (
            <li
              key={charge.id}
              className="flex flex-wrap items-baseline justify-between gap-2 border-b border-borde-suave py-2"
            >
              <span>{charge.concept}</span>
              <span className="tabular-nums">
                {formatPrice(charge.amount)} · {charge.status}
              </span>
            </li>
          ))}
        </ul>
        <form onSubmit={(event) => void addCharge(event)} className="mt-6 grid gap-4 sm:grid-cols-3">
          <TextField label="Concepto" name="concept" required />
          <TextField
            label="Monto en pesos"
            name="amount"
            type="number"
            min={1}
            required
          />
          <div className="flex items-end">
            <Button type="submit" size="sm">
              Agregar cargo
            </Button>
          </div>
        </form>
      </section>
    </>
  )
}