import { cx } from '@jardin-amores/ui'

interface FotoProps {
  /** Nombre base del archivo en /public/img, sin ancho ni extensión. */
  name: string
  widths: number[]
  sizes: string
  alt: string
  width: number
  height: number
  priority?: boolean
  className?: string
}

/** Foto del sitio con srcset en WebP y dimensiones fijas para evitar saltos. */
export function Foto({
  name,
  widths,
  sizes,
  alt,
  width,
  height,
  priority,
  className,
}: FotoProps) {
  const largest = widths[widths.length - 1]
  return (
    <img
      src={`/img/${name}-${largest}.webp`}
      srcSet={widths.map((w) => `/img/${name}-${w}.webp ${w}w`).join(', ')}
      sizes={sizes}
      alt={alt}
      width={width}
      height={height}
      loading={priority ? 'eager' : 'lazy'}
      fetchPriority={priority ? 'high' : undefined}
      decoding={priority ? 'sync' : 'async'}
      className={cx('block h-full w-full object-cover', className)}
    />
  )
}
