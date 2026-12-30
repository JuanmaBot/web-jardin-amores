import { MercadoPagoConfig, Payment, Preference } from 'mercadopago'

export function mpAccessToken(): string {
  const token = process.env.MP_ACCESS_TOKEN?.trim()
  if (!token) {
    throw new Error('Falta MP_ACCESS_TOKEN en el servidor.')
  }
  return token
}

export function mpClient() {
  return new MercadoPagoConfig({ accessToken: mpAccessToken() })
}

export function mpPreference() {
  return new Preference(mpClient())
}

export function mpPayment() {
  return new Payment(mpClient())
}

export function configuredAppUrl(): string | undefined {
  const value = process.env.APP_URL?.trim()
  return value ? value.replace(/\/$/, '') : undefined
}

export function publicAppUrl(baseUrl: string): boolean {
  return (
    /^https:\/\//i.test(baseUrl) &&
    !/^https:\/\/(?:localhost|127\.0\.0\.1|0\.0\.0\.0)(?::|\/|$)/i.test(baseUrl)
  )
}

export function resolveAppUrl(request: Request): string {
  const configured = configuredAppUrl()
  const origin = new URL(request.url).origin
  if (configured && publicAppUrl(configured)) return configured
  if (publicAppUrl(origin)) return origin
  return configured || origin
}

export function webhookUrl(): string | undefined {
  const value = process.env.MP_WEBHOOK_URL?.trim()
  return value || undefined
}

export type MpCheckoutStatus = 'approved' | 'pending' | 'rejected'

export function checkoutStatusFromPayment(status: string | undefined): MpCheckoutStatus {
  if (status === 'approved') return 'approved'
  if (status === 'pending' || status === 'in_process' || status === 'in_mediation') {
    return 'pending'
  }
  return 'rejected'
}
