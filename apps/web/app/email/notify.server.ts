import {
  contactAdminEmail,
  contactAutoReplyEmail,
  emailIdempotencyKey,
  orderCreatedCustomerEmail,
  parseEmailAddress,
  type NewContactMessage,
  type Order,
} from '@jardin-amores/core'
import { adminRecipientsFromEnv, sendEmail } from './resend.server'

export async function notifyOrderCreated(
  order: Order,
  checkoutUrl?: string,
): Promise<void> {
  const customer = orderCreatedCustomerEmail(order, checkoutUrl)
  await sendEmail({
    to: order.customer.email,
    ...customer,
    idempotencyKey: emailIdempotencyKey('order-created', `customer:${order.id}`),
  })
}

export async function notifyContactMessage(message: NewContactMessage): Promise<void> {
  const admins = adminRecipientsFromEnv()
  if (admins.length > 0) {
    const admin = contactAdminEmail(message)
    const key = emailIdempotencyKey(
      'contact',
      `admin:${message.name}:${message.contact}:${message.message.slice(0, 40)}`,
    )
    await sendEmail({ to: admins, ...admin, idempotencyKey: key })
  } else {
    console.warn('[resend] RESEND_ADMIN_TO vacío; no se avisa al equipo por contacto.')
  }

  const replyTo = parseEmailAddress(message.contact)
  if (replyTo) {
    const auto = contactAutoReplyEmail(message)
    await sendEmail({
      to: replyTo,
      ...auto,
      idempotencyKey: emailIdempotencyKey(
        'contact',
        `reply:${message.name}:${replyTo}`,
      ),
    })
  }
}
