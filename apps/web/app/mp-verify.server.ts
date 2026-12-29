import { getRepositories, type Order, type PaymentStatus } from '@jardin-amores/core'
import { checkoutStatusFromPayment, mpPayment } from '~/mp.server'

async function syncPayment(orderId: string, paymentId?: string) {
  const supabaseUrl = import.meta.env.VITE_SUPABASE_URL
  const anonKey = import.meta.env.VITE_SUPABASE_ANON_KEY
  if (!supabaseUrl || !anonKey) {
    throw new Error('Falta la configuración de Supabase.')
  }

  const response = await fetch(`${supabaseUrl}/functions/v1/sync-mp-payment`, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${anonKey}`,
      apikey: anonKey,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ orderId, paymentId }),
  })

  const payload = (await response.json().catch(() => null)) as
    | { status?: string; paymentId?: string | null; error?: string }
    | null

  if (!response.ok) {
    throw new Error(payload?.error || 'No pudimos verificar el pago.')
  }
  return payload
}

export async function verifyOrderPayment(orderId: string, paymentId?: string): Promise<{
  order: Order | null
  status: PaymentStatus
  paymentId: string | null
}> {
  const repos = await getRepositories()
  const order = await repos.orders.get(orderId)
  if (!order) {
    return { order: null, status: 'rejected', paymentId: null }
  }

  if (order.status === 'pagada') {
    return { order, status: 'approved', paymentId: order.paymentId }
  }

  try {
    if (paymentId) {
      const payment = await mpPayment().get({ id: paymentId })
      if (payment.external_reference && payment.external_reference !== order.id) {
        return { order, status: 'rejected', paymentId }
      }
      if (
        payment.transaction_amount != null &&
        Number(payment.transaction_amount) !== Number(order.amount)
      ) {
        return { order, status: 'rejected', paymentId }
      }
    }

    const synced = await syncPayment(orderId, paymentId || undefined)
    const refreshed = (await repos.orders.get(orderId)) ?? order
    const status: PaymentStatus =
      refreshed.status === 'pagada'
        ? 'approved'
        : checkoutStatusFromPayment(synced?.status)

    return {
      order: refreshed,
      status,
      paymentId: refreshed.paymentId ?? synced?.paymentId ?? (paymentId || null),
    }
  } catch (caught) {
    console.error('mp verify', caught)
    return {
      order,
      status: 'pending',
      paymentId: order.paymentId,
    }
  }
}
