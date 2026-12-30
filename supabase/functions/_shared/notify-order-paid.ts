import type { SupabaseClient } from 'npm:@supabase/supabase-js@2'
import {
  emailIdempotencyKey,
  orderPaidAdminEmail,
  orderPaidCustomerEmail,
  type OrderEmailRow,
} from './transactional-email.ts'
import { sendEmail } from './resend.ts'

async function loadOrder(client: SupabaseClient, orderId: string): Promise<OrderEmailRow | null> {
  const { data, error } = await client
    .from('orders')
    .select(
      'id, code, status, service_name, amount, customer_name, customer_email, customer_phone, pet_name, pet_species',
    )
    .eq('id', orderId)
    .maybeSingle()
  if (error) throw error
  if (!data || data.status !== 'pagada') return null
  return {
    id: data.id,
    code: data.code,
    serviceName: data.service_name,
    amount: data.amount,
    customerName: data.customer_name,
    customerEmail: data.customer_email,
    customerPhone: data.customer_phone,
    petName: data.pet_name,
    petSpecies: data.pet_species,
  }
}

async function adminRecipients(client: SupabaseClient): Promise<string[]> {
  const fromEnv = Deno.env.get('RESEND_ADMIN_TO')?.trim()
  if (fromEnv) {
    return fromEnv
      .split(',')
      .map((part) => part.trim())
      .filter(Boolean)
  }
  const { data } = await client
    .from('site_settings')
    .select('email')
    .eq('id', 'default')
    .maybeSingle()
  if (data?.email) return [data.email]
  return []
}

export async function notifyOrderPaid(
  client: SupabaseClient,
  orderId: string,
): Promise<void> {
  const order = await loadOrder(client, orderId)
  if (!order) return

  const customer = orderPaidCustomerEmail(order)
  await sendEmail({
    to: [order.customerEmail],
    ...customer,
    idempotencyKey: emailIdempotencyKey('order-paid', `customer:${order.id}`),
  })

  const admins = await adminRecipients(client)
  if (admins.length === 0) return
  const admin = orderPaidAdminEmail(order)
  await sendEmail({
    to: admins,
    ...admin,
    idempotencyKey: emailIdempotencyKey('order-paid', `admin:${order.id}`),
  })
}