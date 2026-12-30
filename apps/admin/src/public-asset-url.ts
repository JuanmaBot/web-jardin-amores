import {
  isRemoteImageUrl,
  resolveServiceImageUrl,
  serviceFallbackImagePath,
  sitePhotoSlot,
  type SitePhotoSlotId,
} from '@jardin-amores/core'
import { cloudinaryTransformUrl } from '@jardin-amores/media'

/** Origen de la web pública (fotos en `/img`). En local suele ser el dev de la web. */
export function publicWebOrigin(): string {
  const fromEnv = import.meta.env.VITE_PUBLIC_WEB_ORIGIN
  if (typeof fromEnv === 'string' && fromEnv.trim()) {
    return fromEnv.trim().replace(/\/$/, '')
  }
  if (typeof window !== 'undefined' && window.location.port === '5173') {
    return window.location.origin
  }
  return ''
}

function localPublicPath(path: string): string {
  const origin = publicWebOrigin()
  return origin ? `${origin}${path}` : path
}

export function resolveLocalImagePath(path: string): string {
  const trimmed = path.trim()
  if (!trimmed.startsWith('/')) return trimmed
  return localPublicPath(trimmed)
}

export function resolveServiceImageSrc(
  imageUrl: string,
  slug: string,
  width = 800,
): string {
  const effective = resolveServiceImageUrl(imageUrl, slug || 'cremacion')
  if (isRemoteImageUrl(effective)) {
    return cloudinaryTransformUrl(effective, { width })
  }
  return resolveLocalImagePath(effective || serviceFallbackImagePath(slug || 'cremacion'))
}

export function resolveSiteSlotPreview(
  imageUrl: string,
  slotId: SitePhotoSlotId,
  width = 800,
): string {
  const trimmed = imageUrl.trim()
  const slot = sitePhotoSlot(slotId)
  const largest = slot.widths[slot.widths.length - 1]
  const fallback = `/img/${slot.file}-${largest}.webp`
  const effective = trimmed || fallback
  if (effective.startsWith('http') || effective.startsWith('blob:') || effective.startsWith('data:')) {
    return cloudinaryTransformUrl(effective, { width })
  }
  return resolveLocalImagePath(effective)
}