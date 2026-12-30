import { createHash } from 'node:crypto'
import { data } from 'react-router'
import { Preference } from 'mercadopago'
import {
  getRepositories,
  type NewOrder,
  type ServiceSelection,
} from '@jardin-amores/core'
import {
  mpClient,
  publicAppUrl,
  resolveAppUrl,
  webhookUrl,
} from '~/mp.server'
import { notifyOrderCreated } from '~/email/notify.server'
import type { Route } from './+types/api.mp.preference'

function asRecord(value: unknown): Record<string, unknown> | null {
  return value && typeof value === 'object' ? (value as Record<string, unknown>) : null
}

function asText(value: unknown): string {
  return String(value ?? '').trim()
}

function parseSelection(value: unknown): ServiceSelection | undefined {
  const row = asRecord(value)
  if (!row || typeof row.kind !== 'string') return undefined
  return row as ServiceSelection
}

function parseNewOrder(body: Record<string, unknown>): NewOrder | null {
  const customer = asRecord(body.customer)
  const pet = asRecord(body.pet)
  const pickup = asRecord(body.pickup)
  const serviceId = asText(body.serviceId)
  if (!serviceId || !customer || !pet || !pickup) return null

  const name = asText(customer.name)
  const email = asText(customer.email)
  const phone = asText(customer.phone)
  const petName = asText(pet.name)
  const species = asText(pet.species)
  if (!name || !email || !phone || !petName || !species) return null

  return {
    serviceId,
    customer: { name, email, phone },
    pet: { name: petName, species },
    pickup: {
      needed: Boolean(pickup.needed),
      locality: asText(pickup.locality),
    },
    notes: asText(body.notes),
    selection: parseSelection(body.selection),
  }
}

export async function action({ request }: Route.ActionArgs) {
  if (request.method !== 'POST') {
    return data({ error: 'Método no permitido.' }, { status: 405 })
  }

  let body: Record<string, unknown> = {}
  try {
    body = ((await request.json()) as Record<string, unknown>) ?? {}
  } catch {
    return data({ error: 'Pedido inválido.' }, { status: 400 })
  }

  const repos = await getRepositories()
  let orderId = asText(body.orderId)
  let createdNewOrder = false

  try {
    if (!orderId) {
      const input = parseNewOrder(body)
      if (!input) {
        return data({ error: 'Faltan datos para contratar.' }, { status: 400 })
      }
      const created = await repos.orders.create(input)
      orderId = created.id
      createdNewOrder = true
    }
  } catch (caught) {
    const message =
      caught instanceof Error
        ? caught.message
        : caught &&
            typeof caught === 'object' &&
            'message' in caught &&
            typeof caught.message === 'string'
          ? caught.message
          : 'No pudimos preparar la contratación.'
    return data({ error: message }, { status: 400 })
  }

  const order = await repos.orders.get(orderId)
  if (!order) {
    return data({ error: 'No encontramos esa orden.' }, { status: 404 })
  }
  if (order.status !== 'pendiente_pago') {
    return data({ error: 'Esta orden ya no está pendiente de pago.' }, { status: 409 })
  }
  if (!Number.isFinite(order.amount) || order.amount <= 0) {
    return data({ error: 'El importe de la orden no es válido.' }, { status: 400 })
  }

  const baseUrl = resolveAppUrl(request)
  if (!publicAppUrl(baseUrl)) {
    return data(
      {
        error:
          'Para volver al sitio después del pago hace falta una URL pública HTTPS en APP_URL. localhost no es válido para Mercado Pago.',
      },
      { status: 500 },
    )
  }
  const returnUrl = `${baseUrl}/contratar/resultado?orden=${order.id}`
  const notificationUrl = webhookUrl()
  const returnKey = createHash('sha256').update(baseUrl).digest('hex').slice(0, 12)

  try {
    const preference = new Preference(mpClient())
    const result = await preference.create({
      body: {
        items: [
          {
            id: order.serviceId,
            title: order.serviceName,
            quantity: 1,
            unit_price: order.amount,
            currency_id: 'ARS',
          },
        ],
        payer: {
          name: order.customer.name,
          email: order.customer.email,
          phone: { number: order.customer.phone },
        },
        back_urls: {
          success: returnUrl,
          failure: returnUrl,
          pending: returnUrl,
        },
        auto_return: 'approved',
        ...(notificationUrl ? { notification_url: notificationUrl } : {}),
        external_reference: order.id,
        statement_descriptor: 'JARDIN AMORES',
        metadata: {
          order_code: order.code,
          service_id: order.serviceId,
        },
      },
      requestOptions: { idempotencyKey: `preference-${order.id}-${returnKey}` },
    })

    if (!result.init_point) {
      return data({ error: 'Mercado Pago no devolvió el checkout.' }, { status: 502 })
    }

    if (createdNewOrder) {
      void notifyOrderCreated(order, result.init_point).catch((caught) => {
        console.error('order-created email', caught)
      })
    }

    return data({
      preferenceId: result.id ?? null,
      init_point: result.init_point,
      orderId: order.id,
    })
  } catch (caught) {
    console.error('mp preference', caught)
    return data(
      { error: 'No pudimos abrir Mercado Pago. Probá de nuevo en unos minutos.' },
      { status: 502 },
    )
  }
}
