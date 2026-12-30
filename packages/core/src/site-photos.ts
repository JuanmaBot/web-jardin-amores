import { cloudinaryServiceImageForSlug } from './service-cloudinary-urls.ts'

export const SITE_PHOTO_SLOT_IDS = [
  'hero-parque',
  'predio-sendero',
  'predio-jardin',
  'manos-plantando',
  'campo-atardecer',
] as const

export type SitePhotoSlotId = (typeof SITE_PHOTO_SLOT_IDS)[number]

export type SitePhoto = {
  imageUrl: string
  imageAlt: string
}

export type SitePhotos = Record<SitePhotoSlotId, SitePhoto>

export type SitePhotoSlot = {
  id: SitePhotoSlotId
  /** Nombre visible en el admin: deja claro qué foto se está cambiando. */
  label: string
  /** Dónde aparece en la web pública. */
  appearsOn: string
  file: SitePhotoSlotId
  widths: number[]
  defaultAlt: string
}

export const SITE_PHOTO_SLOTS: SitePhotoSlot[] = [
  {
    id: 'hero-parque',
    label: 'Portada — foto principal',
    appearsOn:
      'Inicio (foto grande de arriba) y encabezado de El predio. Si la cambiás, también se usa al compartir el sitio.',
    file: 'hero-parque',
    widths: [800, 1400],
    defaultAlt:
      'El parque al amanecer: un sendero entre pastizales, talas y un ceibo en flor',
  },
  {
    id: 'predio-sendero',
    label: 'El predio — sendero',
    appearsOn:
      'Inicio (sección El predio), página El predio, y respaldo de la ficha de inhumación compartida.',
    file: 'predio-sendero',
    widths: [640, 1200],
    defaultAlt:
      'Un sendero de pasto bajo los árboles, con un banco de madera a un costado',
  },
  {
    id: 'predio-jardin',
    label: 'El predio — jardín',
    appearsOn:
      'Inicio (foto chica de El predio), página El predio, y respaldo de la ficha de inhumación individual.',
    file: 'predio-jardin',
    widths: [640, 1200],
    defaultAlt:
      'Un rincón del parque con árboles jóvenes, flores silvestres y piedras de río',
  },
  {
    id: 'manos-plantando',
    label: 'Manos plantando',
    appearsOn: 'Inicio (junto a servicios, en pantallas grandes) y página El predio.',
    file: 'manos-plantando',
    widths: [640, 1000],
    defaultAlt:
      'Dos manos plantan un árbol joven en la tierra, entre flores silvestres',
  },
  {
    id: 'campo-atardecer',
    label: 'Campo al atardecer',
    appearsOn:
      'Inicio (planes previsionales), página de planes, y respaldo de la ficha de cremación.',
    file: 'campo-atardecer',
    widths: [800, 1400],
    defaultAlt: 'Un árbol solitario en el campo al atardecer',
  },
]

export const defaultSitePhotos: SitePhotos = {
  'hero-parque': { imageUrl: '', imageAlt: '' },
  'predio-sendero': { imageUrl: '', imageAlt: '' },
  'predio-jardin': { imageUrl: '', imageAlt: '' },
  'manos-plantando': { imageUrl: '', imageAlt: '' },
  'campo-atardecer': { imageUrl: '', imageAlt: '' },
}

export function isSitePhotoSlotId(value: string): value is SitePhotoSlotId {
  return (SITE_PHOTO_SLOT_IDS as readonly string[]).includes(value)
}

export function sitePhotoSlot(id: SitePhotoSlotId): SitePhotoSlot {
  return SITE_PHOTO_SLOTS.find((slot) => slot.id === id) ?? SITE_PHOTO_SLOTS[0]
}

export function placeholderSrc(slot: SitePhotoSlotId, width?: number): string {
  const meta = sitePhotoSlot(slot)
  const largest = width ?? meta.widths[meta.widths.length - 1]
  return `/img/${meta.file}-${largest}.webp`
}

function asPhoto(value: unknown): SitePhoto {
  if (!value || typeof value !== 'object') return { imageUrl: '', imageAlt: '' }
  const record = value as { imageUrl?: unknown; imageAlt?: unknown }
  return {
    imageUrl: String(record.imageUrl ?? '').trim(),
    imageAlt: String(record.imageAlt ?? '').trim(),
  }
}

export function mergeSitePhotos(
  partial: Partial<Record<string, Partial<SitePhoto> | null>> | null | undefined,
): SitePhotos {
  const next = { ...defaultSitePhotos }
  if (!partial || typeof partial !== 'object') return next
  for (const id of SITE_PHOTO_SLOT_IDS) {
    next[id] = asPhoto(partial[id])
  }
  return next
}

export function isRemoteImageUrl(url: string): boolean {
  return url.includes('res.cloudinary.com') || url.startsWith('http')
}

export function localAssetName(url: string): string | undefined {
  const match = url.match(/\/img\/([a-z0-9-]+)-\d+\.webp/)
  return match?.[1]
}

/** Slot de foto por defecto según el slug del servicio en la web. */
export const SERVICE_PHOTO_SLOT_BY_SLUG: Record<string, SitePhotoSlotId> = {
  'inhumacion-individual': 'predio-jardin',
  'inhumacion-colectiva': 'predio-sendero',
  'sepultura-parque-memorial': 'predio-jardin',
  'planes-previsionales': 'predio-sendero',
  cremacion: 'campo-atardecer',
  'compostaje-ecologico': 'manos-plantando',
}

/** URL por defecto (Cloudinary) cuando el servicio no tiene foto cargada. */
export function serviceFallbackImagePath(slug: string): string {
  return cloudinaryServiceImageForSlug(slug)
}

/** Nombre base en `/public/img` si la URL del servicio apunta a un asset local. */
export function serviceLocalImageName(imageUrl: string): string | undefined {
  const trimmed = imageUrl.trim()
  if (!trimmed) return undefined
  if (trimmed.startsWith('/img/')) return localAssetName(trimmed)
  return undefined
}

export function ogImageFor(photos: SitePhotos): string {
  const hero = photos['hero-parque']?.imageUrl.trim()
  if (!hero) return '/img/og-default.jpg'
  return hero
}

export function validateSitePhotoUrl(url: string): string | { error: string } {
  const trimmed = url.trim()
  if (!trimmed) return ''
  if (trimmed.startsWith('/img/')) return trimmed
  try {
    const parsed = new URL(trimmed)
    if (parsed.protocol === 'http:' || parsed.protocol === 'https:') return trimmed
  } catch {
    // URL inválida
  }
  return { error: 'Pegá una URL http(s) o una ruta que empiece con /img/.' }
}
