import { useReducer, type FormEvent } from 'react'
import { Link, useParams } from 'react-router'
import {
  formatDate,
  formatPrice,
  orders,
  orderStatusLabels,
  type OrderStatus,
} from '@jardin-amores/core'
import { Button, SelectField, TextField } from '@jardin-amores/ui'
import { StatusBadge } from '../components/StatusBadge'

const STATUSES = Object.keys(orderStatusLabels) as OrderStatus[]

export function OrderDetail() {
  const { id = '' } = useParams()
  const [, refresh] = useReducer((count: number) => count + 1, 0)
  const order = orders.get(id)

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

  function addCharge(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = new FormData(event.currentTarget)
    const amount = Number(form.get('amount'))
    if (!order || !amount) return
    orders.addCharge(order.id, String(form.get('concept')), amount)
    event.currentTarget.reset()
    refresh()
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
            orders.setStatus(order.id, event.target.value as OrderStatus)
            refresh()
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
        <h2 className="text-h3">Traslado y otros cargos</h2>
        {order.charges.length === 0 ? (
          <p className="mt-3 text-tinta-suave">
            Todavía no hay cargos adicionales. Creá uno para enviarle a la
            familia el link de pago del traslado.
          </p>
        ) : (
          <ul className="mt-4 flex flex-col">
            {order.charges.map((charge) => (
              <li
                key={charge.id}
                className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 border-t border-borde-suave py-3"
              >
                <span>
                  {charge.concept}
                  <span className="ml-3 text-small text-tinta-suave">
                    {charge.status === 'pagado' ? 'Pagado' : 'Pago pendiente'}
                  </span>
                </span>
                <span className="tabular-nums">{formatPrice(charge.amount)}</span>
                <span className="w-full break-all text-small text-tinta-suave">
                  Link de pago: {charge.paymentLink}
                </span>
              </li>
            ))}
          </ul>
        )}

        <form onSubmit={addCharge} className="mt-6 grid gap-4 sm:grid-cols-[1fr_10rem_auto] sm:items-end">
          <TextField
            label="Concepto"
            name="concept"
            defaultValue={
              order.pickup.locality ? `Traslado desde ${order.pickup.locality}` : 'Traslado'
            }
            required
          />
          <TextField label="Importe en pesos" name="amount" inputMode="numeric" required />
          <Button type="submit" variant="secondary">
            Crear link de pago
          </Button>
        </form>
      </section>
    </>
  )
}
