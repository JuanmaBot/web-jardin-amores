import { createClient, type SupabaseClient } from 'npm:@supabase/supabase-js@2'

export const cors = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers':
    'authorization, x-client-info, apikey, content-type, x-signature, x-request-id',
}

export function json(body: unknown, status = 200) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { ...cors, 'Content-Type': 'application/json' },
  })
}

export function adminClient(): SupabaseClient {
  const url = Deno.env.get('SUPABASE_URL')
  const key = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')
  if (!url || !key) {
    throw new Error('Faltan SUPABASE_URL o SUPABASE_SERVICE_ROLE_KEY.')
  }
  return createClient(url, key)
}

export function mpAccessToken(): string {
  const token = Deno.env.get('MP_ACCESS_TOKEN')?.trim()
  if (!token) throw new Error('Falta MP_ACCESS_TOKEN.')
  return token
}

export type MpPayment = {
  id: number | string
  status?: string
  transaction_amount?: number
  currency_id?: string
  external_reference?: string
}

export async function fetchPayment(paymentId: string): Promise<MpPayment> {
  const response = await fetch(`https://api.mercadopago.com/v1/payments/${paymentId}`, {
    headers: { Authorization: `Bearer ${mpAccessToken()}` },
  })
  if (response.status === 404) {
    throw new Error(`PAYMENT_NOT_FOUND:${paymentId}`)
  }
  if (!response.ok) {
    throw new Error(`No se pudo leer el pago ${paymentId}.`)
  }
  return (await response.json()) as MpPayment
}

export async function searchPaymentByOrder(orderId: string): Promise<MpPayment | null> {
  const url = new URL('https://api.mercadopago.com/v1/payments/search')
  url.searchParams.set('external_reference', orderId)
  url.searchParams.set('sort', 'date_created')
  url.searchParams.set('criteria', 'desc')
  const response = await fetch(url, {
    headers: { Authorization: `Bearer ${mpAccessToken()}` },
  })
  if (!response.ok) return null
  const payload = (await response.json()) as { results?: MpPayment[] }
  return payload.results?.[0] ?? null
}

export async function applyPaymentToOrder(
  client: SupabaseClient,
  orderId: string,
  payment: MpPayment,
) {
  const { data: order, error } = await client
    .from('orders')
    .select('id, amount, status, payment_id')
    .eq('id', orderId)
    .maybeSingle()
  if (error) throw error
  if (!order) throw new Error('Orden inexistente.')

  if (payment.external_reference && payment.external_reference !== order.id) {
    throw new Error('El pago no corresponde a esta orden.')
  }
  if (
    payment.transaction_amount != null &&
    Number(payment.transaction_amount) !== Number(order.amount)
  ) {
    throw new Error('El importe del pago no coincide con la orden.')
  }
  if (payment.currency_id && payment.currency_id !== 'ARS') {
    throw new Error('La moneda del pago no es ARS.')
  }

  const paymentId = String(payment.id)
  if (order.status === 'pagada' && order.payment_id === paymentId) {
    return { orderId, justPaid: false }
  }

  let justPaid = false
  if (payment.status === 'approved') {
    const { error: updateError } = await client
      .from('orders')
      .update({
        status: 'pagada',
        payment_id: paymentId,
        updated_at: new Date().toISOString(),
      })
      .eq('id', orderId)
      .eq('status', 'pendiente_pago')
    if (updateError) throw updateError
    justPaid = order.status === 'pendiente_pago'
  } else if (paymentId) {
    const { error: updateError } = await client
      .from('orders')
      .update({
        payment_id: paymentId,
        updated_at: new Date().toISOString(),
      })
      .eq('id', orderId)
      .eq('status', 'pendiente_pago')
    if (updateError) throw updateError
  }

  return { orderId, justPaid }
}

export async function hmacSha256Hex(secret: string, message: string) {
  const key = await crypto.subtle.importKey(
    'raw',
    new TextEncoder().encode(secret),
    { name: 'HMAC', hash: 'SHA-256' },
    false,
    ['sign'],
  )
  const signature = await crypto.subtle.sign(
    'HMAC',
    key,
    new TextEncoder().encode(message),
  )
  return [...new Uint8Array(signature)]
    .map((byte) => byte.toString(16).padStart(2, '0'))
    .join('')
}

export function timingSafeEqual(a: string, b: string) {
  if (a.length !== b.length) return false
  let mismatch = 0
  for (let i = 0; i < a.length; i += 1) {
    mismatch |= a.charCodeAt(i) ^ b.charCodeAt(i)
  }
  return mismatch === 0
}
