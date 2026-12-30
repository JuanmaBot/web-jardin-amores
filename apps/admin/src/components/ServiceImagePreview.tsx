import { useEffect, useState } from 'react'
import { resolveServiceImageUrl } from '@jardin-amores/core'
import { resolveServiceImageSrc } from '../public-asset-url'

export function ServiceImagePreview({
  imageUrl,
  slug,
}: {
  imageUrl: string
  slug: string
}) {
  const slugKey = slug || 'cremacion'
  const [src, setSrc] = useState(() =>
    resolveServiceImageSrc(imageUrl, slugKey),
  )

  useEffect(() => {
    setSrc(resolveServiceImageSrc(imageUrl, slugKey))
  }, [imageUrl, slugKey])

  return (
    <img
      src={src}
      alt=""
      className="h-full w-full object-cover"
      onError={() => {
        const fallback = resolveServiceImageSrc(
          resolveServiceImageUrl('', slugKey),
          slugKey,
        )
        if (src !== fallback) setSrc(fallback)
      }}
    />
  )
}