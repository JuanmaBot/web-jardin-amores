import {
  isRemoteImageUrl,
  localAssetName,
  type Service,
  type SitePhotoSlotId,
} from '@jardin-amores/core'
import { cloudinarySrcSet, cloudinaryTransformUrl } from '@jardin-amores/media'
import { SitioFoto } from '~/components/sitio-foto'

const DEFAULT_BY_SLUG: Record<string, { slot: SitePhotoSlotId; alt: string }> = {
  'inhumacion-individual': {
    slot: 'predio-jardin',
    alt: 'Un rincón del parque con árboles jóvenes, flores silvestres y piedras de río',
  },
  'inhumacion-colectiva': {
    slot: 'predio-sendero',
    alt: 'Un sendero de pasto bajo los árboles, con un banco de madera a un costado',
  },
  'sepultura-parque-memorial': {
    slot: 'predio-jardin',
    alt: 'Un rincón del parque con árboles jóvenes, flores silvestres y piedras de río',
  },
  'planes-previsionales': {
    slot: 'predio-sendero',
    alt: 'Un sendero de pasto bajo los árboles, con un banco de madera a un costado',
  },
  cremacion: {
    slot: 'campo-atardecer',
    alt: 'Un árbol solitario en el campo al atardecer',
  },
  'compostaje-ecologico': {
    slot: 'manos-plantando',
    alt: 'Dos manos plantan un árbol joven en la tierra, entre flores silvestres',
  },
}

function slotFromLocalAsset(name: string | undefined): SitePhotoSlotId | undefined {
  if (
    name === 'predio-jardin' ||
    name === 'predio-sendero' ||
    name === 'campo-atardecer' ||
    name === 'hero-parque' ||
    name === 'manos-plantando'
  ) {
    return name
  }
  return undefined
}

/** Foto del servicio: URL remota, asset local del sitio o respaldo por slug. */
export function ServicioFoto({ service }: { service: Service }) {
  const fallback =
    DEFAULT_BY_SLUG[service.slug] ?? DEFAULT_BY_SLUG['sepultura-parque-memorial']
  const url = service.imageUrl.trim()
  const alt = service.imageAlt.trim() || fallback.alt

  if (url && isRemoteImageUrl(url)) {
    return (
      <img
        src={cloudinaryTransformUrl(url, { width: 1200 })}
        srcSet={cloudinarySrcSet(url, [640, 1200])}
        sizes="(min-width: 1024px) 55vw, 92vw"
        alt={alt}
        width={1200}
        height={750}
        loading="lazy"
        decoding="async"
        className="block h-full w-full object-cover"
      />
    )
  }

  const localName = url ? localAssetName(url) : undefined
  const slot = slotFromLocalAsset(localName) || fallback.slot
  const widths = slot === 'campo-atardecer' || slot === 'hero-parque' ? [800, 1400] : [640, 1200]

  return (
    <SitioFoto
      slot={slot}
      widths={widths}
      sizes="(min-width: 1024px) 55vw, 92vw"
      width={1200}
      height={750}
      alt={alt}
    />
  )
}
