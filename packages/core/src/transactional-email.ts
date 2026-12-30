import { formatPrice } from './format'
import { site } from './site'
import type { NewContactMessage } from './contact-messages'
import type { Order } from './types'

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

const brand = site.name

function layout(title: string, bodyHtml: string): string {
  return `<!DOCTYPE html>
<html lang="es">
<head><meta charset="utf-8"><title>${escapeHtml(title)}</title></head>
<body style="font-family:Georgia,'Times New Roman',serif;line-height:1.5;color:#1e2d24;max-width:32rem;margin:0 auto;padding:1.5rem;">
${bodyHtml}
<p style="margin-top:2rem;font-size:0.875rem;color:#4a5c52;">${escapeHtml(brand)}</p>
</body></html>`
}

export function parseEmailAddress(contact: string): string | null {
  const trimmed = contact.trim()
  if (!trimmed.includes('@')) return null
  const match = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.exec(trimmed)
  return match ? trimmed : null
}

export function orderCreatedCustomerEmail(
  order: Order,
  checkoutUrl?: string,
): EmailContent {
  const subject = `${order.code} — recibimos tu pedido`
  const payLine = checkoutUrl
    ? `<p><a href="${escapeHtml(checkoutUrl)}" style="color:#2d5a45;">Continuar el pago en Mercado Pago</a></p>`
    : '<p>Podés completar el pago desde el checkout que abriste en el sitio.</p>'
  const html = layout(
    subject,
    `<h1 style="font-size:1.25rem;font-weight:600;">Hola, ${escapeHtml(order.customer.name)}</h1>
<p>Registramos tu pedido <strong>${escapeHtml(order.code)}</strong> por <strong>${escapeHtml(order.serviceName)}</strong> para ${escapeHtml(order.pet.name)} (${escapeHtml(order.pet.species)}).</p>
<p>Importe: <strong>${escapeHtml(formatPrice(order.amount))}</strong></p>
${payLine}
<p>Cuando el pago se acredite te enviamos la confirmación. Si necesitás ayuda, respondé a este correo o escribinos por WhatsApp.</p>`,
  )
  const text = `Hola, ${order.customer.name}

Registramos tu pedido ${order.code} por ${order.serviceName} para ${order.pet.name} (${order.pet.species}).
Importe: ${formatPrice(order.amount)}.
${checkoutUrl ? `Pago: ${checkoutUrl}` : 'Completá el pago desde el checkout del sitio.'}

${brand}`
  return { subject, html, text }
}

export function orderCreatedAdminEmail(order: Order): EmailContent {
  const subject = `Nueva orden ${order.code} — ${order.customer.name}`
  const html = layout(
    subject,
    `<h1 style="font-size:1.25rem;">Nueva orden pendiente de pago</h1>
<ul style="padding-left:1.25rem;">
<li><strong>Código:</strong> ${escapeHtml(order.code)}</li>
<li><strong>Servicio:</strong> ${escapeHtml(order.serviceName)}</li>
<li><strong>Importe:</strong> ${escapeHtml(formatPrice(order.amount))}</li>
<li><strong>Cliente:</strong> ${escapeHtml(order.customer.name)} — ${escapeHtml(order.customer.email)} — ${escapeHtml(order.customer.phone)}</li>
<li><strong>Mascota:</strong> ${escapeHtml(order.pet.name)} (${escapeHtml(order.pet.species)})</li>
${order.pickup.needed ? `<li><strong>Retiro:</strong> ${escapeHtml(order.pickup.locality)}</li>` : ''}
${order.notes ? `<li><strong>Notas:</strong> ${escapeHtml(order.notes)}</li>` : ''}
</ul>`,
  )
  const text = `Nueva orden ${order.code}
Servicio: ${order.serviceName} — ${formatPrice(order.amount)}
Cliente: ${order.customer.name} / ${order.customer.email} / ${order.customer.phone}
Mascota: ${order.pet.name} (${order.pet.species})`
  return { subject, html, text }
}

export function orderPaidCustomerEmail(order: Order): EmailContent {
  const subject = `${order.code} — pago confirmado`
  const html = layout(
    subject,
    `<h1 style="font-size:1.25rem;">Gracias, ${escapeHtml(order.customer.name)}</h1>
<p>Confirmamos el pago de <strong>${escapeHtml(formatPrice(order.amount))}</strong> por <strong>${escapeHtml(order.serviceName)}</strong> (${escapeHtml(order.code)}).</p>
<p>En breve nos comunicamos para coordinar los próximos pasos con ${escapeHtml(order.pet.name)}.</p>`,
  )
  const text = `Gracias, ${order.customer.name}. Confirmamos el pago de ${formatPrice(order.amount)} por ${order.serviceName} (${order.code}). Nos comunicamos pronto.`
  return { subject, html, text }
}

export function orderPaidAdminEmail(order: Order): EmailContent {
  const subject = `Pago acreditado — ${order.code}`
  const html = layout(
    subject,
    `<h1 style="font-size:1.25rem;">Orden pagada</h1>
<p><strong>${escapeHtml(order.code)}</strong> — ${escapeHtml(order.serviceName)} — ${escapeHtml(formatPrice(order.amount))}</p>
<p>Cliente: ${escapeHtml(order.customer.name)} (${escapeHtml(order.customer.email)})</p>`,
  )
  const text = `Orden pagada: ${order.code} — ${formatPrice(order.amount)} — ${order.customer.name}`
  return { subject, html, text }
}

export function contactAdminEmail(message: NewContactMessage): EmailContent {
  const subject = `Contacto web — ${message.name}`
  const html = layout(
    subject,
    `<h1 style="font-size:1.25rem;">Mensaje desde la web</h1>
<p><strong>${escapeHtml(message.name)}</strong><br>${escapeHtml(message.contact)}</p>
<p style="white-space:pre-wrap;">${escapeHtml(message.message)}</p>`,
  )
  const text = `${message.name} (${message.contact})\n\n${message.message}`
  return { subject, html, text }
}

export function contactAutoReplyEmail(message: NewContactMessage): EmailContent {
  const subject = `Recibimos tu mensaje — ${brand}`
  const html = layout(
    subject,
    `<h1 style="font-size:1.25rem;">Hola, ${escapeHtml(message.name)}</h1>
<p>Recibimos tu mensaje y te respondemos hoy mismo. Si es urgente, escribinos por WhatsApp desde el sitio.</p>`,
  )
  const text = `Hola, ${message.name}. Recibimos tu mensaje y te respondemos hoy mismo.`
  return { subject, html, text }
}

/** Clave estable para idempotencia en Resend. */
export function emailIdempotencyKey(
  event: 'order-created' | 'order-paid' | 'contact',
  id: string,
): string {
  return `${event}:${id}`
}