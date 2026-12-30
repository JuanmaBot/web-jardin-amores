import {
  isRemoteImageUrl,
  localAssetName,
  sitePhotoSlot,
  type SitePhotoSlotId,
} from '@jardin-amores/core'
import { cloudinarySrcSet, cloudinaryTransformUrl } from '@jardin-amores/media'
import { cx } from '@jardin-amores/ui'
import { Foto } from '~/components/foto'
import { useSitePhotos } from '~/site-photos'

interface SitioFotoProps {
  slot: SitePhotoSlotId
  widths: number[]
  sizes: string
  alt: string
  width: number
  height: number
  priority?: boolean
  className?: string
}

/** Foto de un slot del sitio: URL remota, asset local o placeholder de /img. */
export function SitioFoto({
  slot,
  widths,
  sizes,
  alt,
  width,
  height,
  priority,
  className,
}: SitioFotoProps) {
  const photos = useSitePhotos()
  const configured = photos[slot]
  const fallback = sitePhotoSlot(slot)
  const url = configured?.imageUrl.trim() ?? ''
  const resolvedAlt = configured?.imageAlt.trim() || alt
  const largest = widths[widths.length - 1]

  if (url && isRemoteImageUrl(url)) {
    return (
      <img
        src={cloudinaryTransformUrl(url, { width: largest })}
        srcSet={cloudinarySrcSet(url, widths)}
        sizes={sizes}
        alt={resolvedAlt}
        width={width}
        height={height}
        loading={priority ? 'eager' : 'lazy'}
        fetchPriority={priority ? 'high' : undefined}
        decoding={priority ? 'sync' : 'async'}
        className={cx('block h-full w-full object-cover', className)}
      />
    )
  }

  const name = (url && localAssetName(url)) || fallback.file

  return (
    <Foto
      name={name}
      widths={widths}
      sizes={sizes}
      width={width}
      height={height}
      priority={priority}
      alt={resolvedAlt}
      className={className}
    />
  )
}
