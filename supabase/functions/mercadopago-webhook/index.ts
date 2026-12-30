import 'jsr:@supabase/functions-js/edge-runtime.d.ts'
import {
  adminClient,
  applyPaymentToOrder,
  cors,
  fetchPayment,
  hmacSha256Hex,
  json,
  timingSafeEqual,
} from '../_shared/mp.ts'
import { notifyOrderPaid } from '../_shared/notify-order-paid.ts'

function parseSignature(header: string) {
  return Object.fromEntries(
    header.split(',').map((part) => {
      const [key, ...rest] = part.split('=')
      return [key.trim(), rest.join('=').trim()]
    }),
  )
}

async function alreadyProcessed(
  client: ReturnType<typeof adminClient>,
  eventKey: string,
) {
  const { data } = await client
    .from('mp_webhook_events')
    .select('id')
    .eq('id', eventKey)
    .maybeSingle()
  return Boolean(data)
}

async function markProcessed(
  client: ReturnType<typeof adminClient>,
  eventKey: string,
  topic: string,
  resourceId: string,
) {
  await client.from('mp_webhook_events').upsert({
    id: eventKey,
    topic,
    resource_id: resourceId,
  })
}

Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response('ok', { headers: cors })
  }
  if (req.method !== 'POST') {
    return json({ error: 'Method not allowed' }, 405)
  }

  const secret = Deno.env.get('MP_WEBHOOK_SECRET')?.trim()
  const signature = req.headers.get('x-signature') ?? ''
  const requestId = req.headers.get('x-request-id') ?? ''
  const url = new URL(req.url)

  let body: { type?: string; action?: string; data?: { id?: string | number } } = {}
  try {
    body = (await req.json()) as typeof body
  } catch {
    return json({ error: 'Invalid JSON' }, 400)
  }

  const dataId = String(body.data?.id ?? url.searchParams.get('data.id') ?? '').trim()
  const topic = String(body.type ?? url.searchParams.get('type') ?? '').trim()

  if (secret) {
    const parts = parseSignature(signature)
    const ts = parts.ts
    const v1 = parts.v1
    if (!ts || !v1 || !dataId || !requestId) {
      return json({ error: 'Missing signature' }, 400)
    }
    const canonical = `id:${dataId};request-id:${requestId};ts:${ts};`
    const expected = await hmacSha256Hex(secret, canonical)
    if (!timingSafeEqual(expected, v1)) {
      return json({ error: 'Invalid signature' }, 401)
    }
  } else {
    console.warn('MP_WEBHOOK_SECRET no configurado; se omite la validación HMAC.')
  }

  if (!dataId) return json({ ok: true })

  const eventKey = `${topic || 'unknown'}:${dataId}:${body.action ?? 'notify'}`

  try {
    const client = adminClient()
    if (await alreadyProcessed(client, eventKey)) {
      return json({ ok: true, duplicate: true })
    }

    if (topic === 'payment' || topic === 'payment.updated' || !topic) {
      try {
        const payment = await fetchPayment(dataId)
        const orderId = payment.external_reference
        if (orderId) {
          await applyPaymentToOrder(client, orderId, payment)
          if (payment.status === 'approved') {
            try {
              await notifyOrderPaid(client, orderId)
            } catch (notifyError) {
              console.error('order-paid email', notifyError)
            }
          }
        }
      } catch (caught) {
        if (!(caught instanceof Error) || !caught.message.startsWith('PAYMENT_NOT_FOUND:')) {
          throw caught
        }
      }
    }

    await markProcessed(client, eventKey, topic || 'payment', dataId)
    return json({ ok: true })
  } catch (caught) {
    console.error('mercadopago-webhook', caught)
    return json({ error: 'Webhook processing failed' }, 500)
  }
})
