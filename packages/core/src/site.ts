/**
 * Datos del negocio que se muestran en todo el sitio.
 *
 * PENDIENTE: teléfono, email, horarios y razón social son provisorios.
 * Ver docs/pendientes-cliente.md antes de publicar.
 */
export const site = {
  name: 'El Jardín de mis Ángeles',
  description:
    'Parque cementerio ecológico para mascotas en Río Tala, San Pedro. Inhumación en tierra y cremación, con atención directa de sus dueños.',
  locality: 'Río Tala',
  city: 'San Pedro',
  province: 'Buenos Aires',
  country: 'AR',
  serviceArea: 'Ciudad de Buenos Aires y AMBA',
  /** Formato internacional sin signos, para enlaces wa.me. */
  whatsapp: '5491100000000',
  phoneDisplay: '11 0000-0000',
  email: 'hola@eljardindemisamores.example',
  hours: 'Todos los días, de 9 a 18 h',
  legalName: 'El Jardín de mis Ángeles',
  taxId: '00-00000000-0',
} as const

export function siteUrl(path = '/'): string {
  const base: string =
    import.meta.env.VITE_SITE_URL ?? 'http://localhost:5173'
  return new URL(path, base).toString()
}

export function whatsappUrl(message?: string): string {
  const query = message ? `?text=${encodeURIComponent(message)}` : ''
  return `https://wa.me/${site.whatsapp}${query}`
}

export {
  defaultSiteSettings,
  mergeSiteSettings,
  normalizeWhatsappInput,
  SOCIAL_NETWORK_LABELS,
  SOCIAL_NETWORKS,
  socialNetworkLabel,
  validateSiteSettings,
  whatsappUrlFor,
  type SiteSettings,
  type SocialLink,
  type SocialNetworkId,
} from './site-settings'
