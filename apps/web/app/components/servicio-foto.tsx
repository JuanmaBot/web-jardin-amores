import { useState } from 'react'
import {
  isRemoteImageUrl,
  resolveServiceImageUrl,
  SERVICE_PHOTO_SLOT_BY_SLUG,
  sitePhotoSlot,
  type Service,
} from '@jardin-amores/core'
import { cloudinarySrcSet, cloudinaryTransformUrl } from '@jardin-amores/media'
import { SitioFoto } from '~/components/sitio-foto'

function slotFallback(service: Service) {
  const slot =
    SERVICE_PHOTO_SLOT_BY_SLUG[service.slug] ??
    SERVICE_PHOTO_SLOT_BY_SLUG['sepultura-parque-memorial']
  return {
    slot,
    alt: sitePhotoSlot(slot).defaultAlt,
  }
}

/** Foto del servicio: URL remota, asset local del sitio o respaldo por slug. */
export function ServicioFoto({
  service,
  sizes = '(min-width: 1024px) 55vw, 92vw',
  widths = [640, 1200],
}: {
  service: Service
  sizes?: string
  widths?: number[]
}) {
  const fallback = slotFallback(service)
  const url = resolveServiceImageUrl(service.imageUrl, service.slug)
  const alt = service.imageAlt.trim() || fallback.alt
  const [remoteFailed, setRemoteFailed] = useState(false)

  if (url && isRemoteImageUrl(url) && !remoteFailed) {
    return (
      <img
        src={cloudinaryTransformUrl(url, { width: 1200 })}
        srcSet={cloudinarySrcSet(url, widths)}
        sizes={sizes}
        alt={alt}
        width={1200}
        height={750}
        loading="lazy"
        decoding="async"
        className="block h-full w-full object-cover"
        onError={() => setRemoteFailed(true)}
      />
    )
  }

  const slotWidths = sitePhotoSlot(fallback.slot).widths

  return (
    <SitioFoto
      slot={fallback.slot}
      widths={widths.length ? widths : slotWidths}
      sizes={sizes}
      width={1200}
      height={750}
      alt={alt}
    />
  )
}