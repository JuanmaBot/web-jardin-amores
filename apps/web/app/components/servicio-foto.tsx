import { type Service } from '@jardin-amores/core'
import { cloudinaryTransformUrl } from '@jardin-amores/media'
import { Foto } from '~/components/foto'

const DEFAULT_BY_SLUG: Record<string, { name: string; alt: string }> = {
  'inhumacion-individual': {
    name: 'predio-jardin',
    alt: 'Un rincón del parque con árboles jóvenes, flores silvestres y piedras de río',
  },
  'inhumacion-colectiva': {
    name: 'predio-sendero',
    alt: 'Un sendero de pasto bajo los árboles, con un banco de madera a un costado',
  },
  cremacion: {
    name: 'campo-atardecer',
    alt: 'Un árbol solitario en el campo al atardecer',
  },
}

function localAssetName(url: string): string | undefined {
  const match = url.match(/\/img\/([a-z0-9-]+)-\d+\.webp/)
  return match?.[1]
}

/** Foto del servicio: URL remota, asset local del sitio o respaldo por slug. */
export function ServicioFoto({ service }: { service: Service }) {
  const fallback = DEFAULT_BY_SLUG[service.slug] ?? DEFAULT_BY_SLUG['inhumacion-individual']
  const url = service.imageUrl.trim()
  const alt = service.imageAlt.trim() || fallback.alt

  if (url && (url.includes('res.cloudinary.com') || url.startsWith('http'))) {
    return (
      <img
        src={cloudinaryTransformUrl(url, { width: 1200 })}
        alt={alt}
        width={1200}
        height={750}
        loading="lazy"
        decoding="async"
        className="block h-full w-full object-cover"
      />
    )
  }

  const name = (url && localAssetName(url)) || fallback.name
  const widths = name === 'campo-atardecer' ? [800, 1400] : [640, 1200]

  return (
    <Foto
      name={name}
      widths={widths}
      sizes="(min-width: 1024px) 55vw, 92vw"
      width={1200}
      height={750}
      alt={alt}
    />
  )
}