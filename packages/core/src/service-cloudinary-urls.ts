import type { SitePhotoSlotId } from './site-photos'

/** Fotos stock de servicios en Cloudinary (`jardin-amores/services`). */
export const CLOUDINARY_SERVICE_STOCK: Record<
  'campo-atardecer' | 'predio-jardin' | 'predio-sendero' | 'manos-plantando',
  string
> = {
  'campo-atardecer':
    'https://res.cloudinary.com/dd3zvacau/image/upload/v1798659120/jardin-amores/services/servicio-campo-atardecer.webp',
  'predio-jardin':
    'https://res.cloudinary.com/dd3zvacau/image/upload/v1798659123/jardin-amores/services/servicio-predio-jardin.webp',
  'predio-sendero':
    'https://res.cloudinary.com/dd3zvacau/image/upload/v1798659125/jardin-amores/services/servicio-predio-sendero.webp',
  'manos-plantando':
    'https://res.cloudinary.com/dd3zvacau/image/upload/v1798659127/jardin-amores/services/servicio-manos-plantando.webp',
}

const BY_SLUG = {
  cremacion: CLOUDINARY_SERVICE_STOCK['campo-atardecer'],
  'sepultura-parque-memorial': CLOUDINARY_SERVICE_STOCK['predio-jardin'],
  'inhumacion-individual': CLOUDINARY_SERVICE_STOCK['predio-jardin'],
  'inhumacion-colectiva': CLOUDINARY_SERVICE_STOCK['predio-sendero'],
  'planes-previsionales': CLOUDINARY_SERVICE_STOCK['predio-sendero'],
  'compostaje-ecologico': CLOUDINARY_SERVICE_STOCK['manos-plantando'],
} as const

export function cloudinaryServiceImageForSlug(slug: string): string {
  return (
    BY_SLUG[slug as keyof typeof BY_SLUG] ??
    CLOUDINARY_SERVICE_STOCK['predio-jardin']
  )
}

/** Normaliza URL guardada: rutas `/img/` legacy → Cloudinary stock. */
export function resolveServiceImageUrl(imageUrl: string, slug: string): string {
  const trimmed = imageUrl.trim()
  if (trimmed.includes('res.cloudinary.com') || trimmed.startsWith('http')) {
    return trimmed
  }
  if (trimmed.startsWith('/img/') || !trimmed) {
    return cloudinaryServiceImageForSlug(slug)
  }
  return trimmed
}

export function cloudinaryServiceImageForSlot(slot: SitePhotoSlotId): string {
  if (slot === 'hero-parque') return CLOUDINARY_SERVICE_STOCK['predio-jardin']
  if (slot in CLOUDINARY_SERVICE_STOCK) {
    return CLOUDINARY_SERVICE_STOCK[slot as keyof typeof CLOUDINARY_SERVICE_STOCK]
  }
  return CLOUDINARY_SERVICE_STOCK['predio-jardin']
}