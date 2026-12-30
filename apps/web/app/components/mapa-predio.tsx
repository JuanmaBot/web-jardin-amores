import { useId, useState } from 'react'
import { buttonStyles, cx } from '@jardin-amores/ui'

/**
 * Mapa embebido de Google, enmarcado como el resto de las fotos del sitio.
 * Por defecto es compacto; se puede ampliar para recorrer la zona.
 */
export function MapaPredio({
  embedSrc,
  mapsHref,
}: {
  embedSrc: string
  mapsHref: string
}) {
  const [ampliado, setAmpliado] = useState(false)
  const mapaId = useId()

  return (
    <figure className="lg:col-span-12">
      <div className="overflow-hidden rounded-xl border border-borde bg-papel-hondo shadow-suave">
        <div className="p-1.5 sm:p-2">
          <div
            id={mapaId}
            className={cx(
              'relative w-full overflow-hidden rounded-[0.625rem] bg-salvia-clara',
              'transition-[height] duration-300 ease-[var(--ease-out)]',
              ampliado
                ? 'h-[22rem] sm:h-[28rem] lg:h-[32rem]'
                : 'h-56 sm:h-64 lg:h-72',
            )}
          >
            <iframe
              title="Mapa de Google: Finca Santa María Reina, 68Q6+V2W, Río Tala, San Pedro"
              src={embedSrc}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="absolute inset-0 h-full w-full border-0"
            />
          </div>
        </div>
        <div className="flex flex-wrap items-center gap-3 border-t border-borde-suave px-4 py-3 sm:px-5">
          <button
            type="button"
            className={buttonStyles({ variant: 'secondary' })}
            aria-expanded={ampliado}
            aria-controls={mapaId}
            onClick={() => setAmpliado((valor) => !valor)}
          >
            {ampliado ? 'Reducir mapa' : 'Ampliar mapa'}
          </button>
        </div>
      </div>
      <figcaption className="mt-3 text-small text-tinta-suave">
        Si el mapa no se ve,{' '}
        <a
          href={mapsHref}
          target="_blank"
          rel="noreferrer"
          className="enlace"
        >
          abrilo en Google Maps
        </a>
        .
      </figcaption>
      <noscript>
        <p className="mt-3 text-small text-tinta-suave">
          <a
            href={mapsHref}
            target="_blank"
            rel="noreferrer"
            className="enlace"
          >
            Ver la ubicación en Google Maps
          </a>
        </p>
      </noscript>
    </figure>
  )
}
