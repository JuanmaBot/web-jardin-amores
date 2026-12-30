import 'jsr:@supabase/functions-js/edge-runtime.d.ts'
import {
  adminClient,
  applyPaymentToOrder,
  cors,
  fetchPayment,
  json,
  searchPaymentByOrder,
} from '../_shared/mp.ts'
import { notifyOrderPaid } from '../_shared/notify-order-paid.ts'

Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response('ok', { headers: cors })
  }
  if (req.method !== 'POST') {
    return json({ error: 'Method not allowed' }, 405)
  }

  let orderId = ''
  let paymentId = ''
  try {
    const body = (await req.json()) as { orderId?: unknown; paymentId?: unknown }
    orderId = String(body.orderId ?? '').trim()
    paymentId = String(body.paymentId ?? '').trim()
  } catch {
    return json({ error: 'Invalid JSON' }, 400)
  }

  if (!orderId) return json({ error: 'Falta la orden.' }, 400)

  try {
    const payment = paymentId
      ? await fetchPayment(paymentId)
      : await searchPaymentByOrder(orderId)

    if (!payment) {
      return json({ status: 'pending', paymentId: null })
    }

    const client = adminClient()
    await applyPaymentToOrder(client, orderId, payment)
    if (payment.status === 'approved') {
      try {
        await notifyOrderPaid(client, orderId)
      } catch (notifyError) {
        console.error('order-paid email', notifyError)
      }
    }
    return json({
      status: payment.status ?? 'pending',
      paymentId: String(payment.id),
    })
  } catch (caught) {
    console.error('sync-mp-payment', caught)
    return json(
      { error: caught instanceof Error ? caught.message : 'No se pudo sincronizar el pago.' },
      502,
    )
  }
})
