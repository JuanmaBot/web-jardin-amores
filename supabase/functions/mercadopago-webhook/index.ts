import 'jsr:@supabase/functions-js/edge-runtime.d.ts'

/**
 * Webhook de Mercado Pago (stub).
 * En producción: validar firma, actualizar órdenes con service_role y emitir emails.
 */
Deno.serve(async (req) => {
  if (req.method !== 'POST') {
    return new Response(JSON.stringify({ error: 'Method not allowed' }), {
      status: 405,
      headers: { 'Content-Type': 'application/json' },
    })
  }

  let body: unknown
  try {
    body = await req.json()
  } catch {
    return new Response(JSON.stringify({ error: 'Invalid JSON' }), {
      status: 400,
      headers: { 'Content-Type': 'application/json' },
    })
  }

  console.log('mercadopago-webhook (stub)', body)

  return new Response(JSON.stringify({ ok: true, stub: true }), {
    headers: { 'Content-Type': 'application/json' },
  })
})