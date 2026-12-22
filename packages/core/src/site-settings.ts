import { site } from './site'

export type SiteSettings = {
  /** Formato internacional sin signos, para wa.me. */
  whatsapp: string
  phoneDisplay: string
  email: string
}

export const defaultSiteSettings: SiteSettings = {
  whatsapp: site.whatsapp,
  phoneDisplay: site.phoneDisplay,
  email: site.email,
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export function isValidEmail(email: string): boolean {
  return EMAIL_RE.test(email.trim())
}

export function mergeSiteSettings(
  partial: Partial<SiteSettings> | null | undefined,
): SiteSettings {
  const whatsapp = partial?.whatsapp?.replace(/\D/g, '')
  const phoneDisplay = partial?.phoneDisplay?.trim()
  const email = partial?.email?.trim()
  return {
    whatsapp:
      whatsapp && whatsapp.length >= 10 ? whatsapp : defaultSiteSettings.whatsapp,
    phoneDisplay: phoneDisplay || defaultSiteSettings.phoneDisplay,
    email:
      email && isValidEmail(email) ? email.toLowerCase() : defaultSiteSettings.email,
  }
}

export function whatsappUrlFor(settings: SiteSettings, message?: string): string {
  const query = message ? `?text=${encodeURIComponent(message)}` : ''
  return `https://wa.me/${settings.whatsapp}${query}`
}

export function normalizeWhatsappInput(raw: string): string {
  return raw.replace(/\D/g, '')
}

export function validateSiteSettings(
  input: Partial<SiteSettings>,
): SiteSettings | { error: string } {
  const whatsapp = normalizeWhatsappInput(String(input.whatsapp ?? ''))
  if (whatsapp.length < 10 || whatsapp.length > 15) {
    return {
      error:
        'El WhatsApp debe tener entre 10 y 15 dígitos en formato internacional (sin +).',
    }
  }
  const phoneDisplay = String(input.phoneDisplay ?? '').trim()
  if (!phoneDisplay) {
    return { error: 'Indicá cómo se muestra el teléfono en la web.' }
  }
  const email = String(input.email ?? '').trim().toLowerCase()
  if (!isValidEmail(email)) {
    return { error: 'Ingresá un email de contacto válido.' }
  }
  return { whatsapp, phoneDisplay, email }
}