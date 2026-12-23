export const SOCIAL_NETWORKS = [
  'instagram',
  'facebook',
  'whatsapp',
  'tiktok',
  'youtube',
  'google-maps',
  'other',
] as const

export type SocialNetworkId = (typeof SOCIAL_NETWORKS)[number]

export type SocialLink = {
  id: string
  network: SocialNetworkId
  label: string
  url: string
}

export type SiteSettings = {
  /** Formato internacional sin signos, para wa.me. */
  whatsapp: string
  phoneDisplay: string
  email: string
  socials: SocialLink[]
}

export const SOCIAL_NETWORK_LABELS: Record<SocialNetworkId, string> = {
  instagram: 'Instagram',
  facebook: 'Facebook',
  whatsapp: 'WhatsApp',
  tiktok: 'TikTok',
  youtube: 'YouTube',
  'google-maps': 'Google Maps',
  other: 'Otra red',
}

const SOCIAL_HOSTS: Record<Exclude<SocialNetworkId, 'other'>, string[]> = {
  instagram: ['instagram.com', 'instagr.am'],
  facebook: ['facebook.com', 'fb.com', 'fb.me'],
  whatsapp: ['wa.me', 'whatsapp.com'],
  tiktok: ['tiktok.com'],
  youtube: ['youtube.com', 'youtu.be'],
  'google-maps': ['google.com', 'maps.app.goo.gl', 'goo.gl', 'g.page'],
}

/** Enlace de ubicación que ya usa la página El predio. */
export const defaultGoogleMapsUrl =
  'https://maps.app.goo.gl/4fJcZyuphM89Brns6'

/** Mismos valores provisorios que `site` en site.ts (sin import para evitar ciclo de módulos). */
export const defaultSiteSettings: SiteSettings = {
  whatsapp: '5491100000000',
  phoneDisplay: '11 0000-0000',
  email: 'hola@eljardindemisamores.example',
  socials: [
    {
      id: 'google-maps',
      network: 'google-maps',
      label: 'Google Maps',
      url: defaultGoogleMapsUrl,
    },
  ],
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const MAX_SOCIALS = 12

export function isValidEmail(email: string): boolean {
  return EMAIL_RE.test(email.trim())
}

export function isSocialNetworkId(value: string): value is SocialNetworkId {
  return (SOCIAL_NETWORKS as readonly string[]).includes(value)
}

export function socialNetworkLabel(
  network: SocialNetworkId,
  customLabel?: string,
): string {
  if (network === 'other') {
    const label = customLabel?.trim()
    return label || SOCIAL_NETWORK_LABELS.other
  }
  return SOCIAL_NETWORK_LABELS[network]
}

export function normalizeHttpUrl(raw: string): string | null {
  const trimmed = raw.trim()
  if (!trimmed) return null
  const withProtocol = /^https?:\/\//i.test(trimmed)
    ? trimmed
    : `https://${trimmed}`
  try {
    const url = new URL(withProtocol)
    if (url.protocol !== 'http:' && url.protocol !== 'https:') return null
    if (!url.hostname.includes('.')) return null
    return url.toString()
  } catch {
    return null
  }
}

function hostMatches(hostname: string, allowed: string[]): boolean {
  const host = hostname.replace(/^www\./i, '').toLowerCase()
  return allowed.some(
    (domain) => host === domain || host.endsWith(`.${domain}`),
  )
}

export function validateSocialUrl(
  network: SocialNetworkId,
  raw: string,
): string | { error: string } {
  const url = normalizeHttpUrl(raw)
  if (!url) {
    return { error: 'Ingresá un enlace válido que empiece con https://.' }
  }
  if (network === 'other') return url
  const hostname = new URL(url).hostname
  if (!hostMatches(hostname, SOCIAL_HOSTS[network])) {
    return {
      error: `El enlace de ${SOCIAL_NETWORK_LABELS[network]} no parece de esa red.`,
    }
  }
  return url
}

function coerceSocialLink(item: unknown, index: number): SocialLink | null {
  if (!item || typeof item !== 'object') return null
  const record = item as Record<string, unknown>
  const networkRaw = String(record.network ?? '')
  if (!isSocialNetworkId(networkRaw)) return null
  const urlResult = validateSocialUrl(networkRaw, String(record.url ?? ''))
  if (typeof urlResult !== 'string') return null
  const customLabel = String(record.label ?? '').trim()
  if (networkRaw === 'other' && !customLabel) return null
  const id = String(record.id ?? '').trim() || `${networkRaw}-${index + 1}`
  return {
    id,
    network: networkRaw,
    label: socialNetworkLabel(networkRaw, customLabel),
    url: urlResult,
  }
}

export function mergeSocialLinks(raw: unknown): SocialLink[] {
  if (raw == null) return defaultSiteSettings.socials.map((link) => ({ ...link }))
  if (!Array.isArray(raw)) {
    return defaultSiteSettings.socials.map((link) => ({ ...link }))
  }
  const seen = new Set<string>()
  const links: SocialLink[] = []
  raw.forEach((item, index) => {
    const link = coerceSocialLink(item, index)
    if (!link || seen.has(link.id)) return
    seen.add(link.id)
    links.push(link)
  })
  return links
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
    socials: mergeSocialLinks(partial?.socials),
  }
}

export function whatsappUrlFor(settings: SiteSettings, message?: string): string {
  const query = message ? `?text=${encodeURIComponent(message)}` : ''
  return `https://wa.me/${settings.whatsapp}${query}`
}

export function normalizeWhatsappInput(raw: string): string {
  return raw.replace(/\D/g, '')
}

export function validateSocialLinks(
  input: unknown,
): SocialLink[] | { error: string } {
  if (input == null) return []
  if (!Array.isArray(input)) {
    return { error: 'Las redes sociales tienen un formato inválido.' }
  }
  if (input.length > MAX_SOCIALS) {
    return { error: `Podés cargar hasta ${MAX_SOCIALS} enlaces.` }
  }
  const links: SocialLink[] = []
  const seen = new Set<string>()
  for (const [index, item] of input.entries()) {
    if (!item || typeof item !== 'object') {
      return { error: 'Hay un enlace de red incompleto.' }
    }
    const record = item as Record<string, unknown>
    const urlRaw = String(record.url ?? '').trim()
    if (!urlRaw) continue
    const networkRaw = String(record.network ?? '')
    if (!isSocialNetworkId(networkRaw)) {
      return { error: 'Elegí una red válida para cada enlace.' }
    }
    const customLabel = String(record.label ?? '').trim()
    if (networkRaw === 'other' && !customLabel) {
      return { error: 'Indicá el nombre de la red personalizada.' }
    }
    const urlResult = validateSocialUrl(networkRaw, urlRaw)
    if (typeof urlResult !== 'string') {
      const name = socialNetworkLabel(networkRaw, customLabel)
      return { error: `${name}: ${urlResult.error}` }
    }
    const id = String(record.id ?? '').trim() || `${networkRaw}-${index + 1}`
    if (seen.has(id)) {
      return { error: 'Hay enlaces duplicados. Revisá las redes cargadas.' }
    }
    seen.add(id)
    links.push({
      id,
      network: networkRaw,
      label: socialNetworkLabel(networkRaw, customLabel),
      url: urlResult,
    })
  }
  return links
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
  const socials = validateSocialLinks(input.socials ?? [])
  if ('error' in socials) return socials
  return { whatsapp, phoneDisplay, email, socials }
}
