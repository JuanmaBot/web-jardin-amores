import { Link } from 'react-router'
import { tributeYears, type Tribute } from '@jardin-amores/core'
import { cloudinarySrcSet, cloudinaryTransformUrl } from '@jardin-amores/media'
import { cx } from '@jardin-amores/ui'

/**
 * Tarjeta de homenaje. El marco en arco es exclusivo de los homenajes:
 * remite a un portal de jardín y distingue estas fotos del resto del sitio.
 */
export function HomenajeTarjeta({
  tribute,
  className,
  sizes = '(min-width: 1024px) 28vw, (min-width: 640px) 45vw, 90vw',
}: {
  tribute: Tribute
  className?: string
  sizes?: string
}) {
  const photo = tribute.photos[0]
  return (
    <Link
      to={`/homenajes/${tribute.slug}`}
      viewTransition
      className={cx('group block no-underline', className)}
    >
      <div className="foto-zoom grano relative aspect-[3/4] overflow-hidden rounded-arco bg-salvia-clara">
        {photo && (
          <img
            src={cloudinaryTransformUrl(photo.url, { width: 800 })}
            srcSet={cloudinarySrcSet(photo.url, [480, 800])}
            alt={photo.alt}
            width={800}
            height={1067}
            sizes={sizes}
            loading="lazy"
            decoding="async"
            className="h-full w-full object-cover"
          />
        )}
      </div>
      <div className="mt-5 flex items-baseline justify-between gap-4">
        <h3 className="text-h2">{tribute.petName}</h3>
        <p className="shrink-0 text-small text-tinta-suave tabular-nums">
          {tributeYears(tribute)}
        </p>
      </div>
      <p className="display mt-2 max-w-[30ch] text-lead italic text-tinta-suave">
        {tribute.epitaph}
      </p>
    </Link>
  )
}
