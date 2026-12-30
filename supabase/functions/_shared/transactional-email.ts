/** Plantillas de correo (mirror de packages/core/src/transactional-email.ts). */

function escapeHtml(value: string): string {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
}

export type EmailContent = {
  subject: string
  html: string
  text: string
}

const brand = 'El Jardín de mis Ángeles'

function layout(title: string, bodyHtml: string): string {
  return `<!DOCTYPE html>
<html lang="es">
<head><meta charset="utf-8"><title>${escapeHtml(title)}</title></head>
<body style="font-family:Georgia,'Times New Roman',serif;line-height:1.5;color:#1e2d24;max-width:32rem;margin:0 auto;padding:1.5rem;">
${bodyHtml}
<p style="margin-top:2rem;font-size:0.875rem;color:#4a5c52;">${escapeHtml(brand)}</p>
</body></html>`
}

function formatPrice(amount: number): string {
  return new Intl.NumberFormat('es-AR', {
    style: 'currency',
    currency: 'ARS',
    maximumFractionDigits: 0,
  })
    .format(amount)
    .replace(/\s/g, '\u00a0')
}

export type OrderEmailRow = {
  id: string
  code: string
  serviceName: string
  amount: number
  customerName: string
  customerEmail: string
  customerPhone: string
  petName: string
  petSpecies: string
}

export function orderPaidCustomerEmail(order: OrderEmailRow): EmailContent {
  const subject = `${order.code} — pago confirmado`
  const html = layout(
    subject,
    `<h1 style="font-size:1.25rem;">Gracias, ${escapeHtml(order.customerName)}</h1>
<p>Confirmamos el pago de <strong>${escapeHtml(formatPrice(order.amount))}</strong> por <strong>${escapeHtml(order.serviceName)}</strong> (${escapeHtml(order.code)}).</p>
<p>En breve nos comunicamos para coordinar los próximos pasos con ${escapeHtml(order.petName)}.</p>`,
  )
  const text = `Gracias, ${order.customerName}. Confirmamos el pago de ${formatPrice(order.amount)} por ${order.serviceName} (${order.code}).`
  return { subject, html, text }
}

export function orderPaidAdminEmail(order: OrderEmailRow): EmailContent {
  const subject = `Pago acreditado — ${order.code}`
  const html = layout(
    subject,
    `<h1 style="font-size:1.25rem;">Orden pagada</h1>
<p><strong>${escapeHtml(order.code)}</strong> — ${escapeHtml(order.serviceName)} — ${escapeHtml(formatPrice(order.amount))}</p>
<p>Cliente: ${escapeHtml(order.customerName)} (${escapeHtml(order.customerEmail)})</p>`,
  )
  const text = `Orden pagada: ${order.code} — ${formatPrice(order.amount)} — ${order.customerName}`
  return { subject, html, text }
}

export function emailIdempotencyKey(
  event: 'order-paid',
  id: string,
): string {
  return `${event}:${id}`
}