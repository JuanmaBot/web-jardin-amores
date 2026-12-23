import { formatPrice } from './format'
import type {
  BurialCatalog,
  BurialPlanId,
  BurialSizeId,
  CremationCatalog,
  CremationModalityId,
  CremationWeightBandId,
  Service,
  ServiceCatalog,
  ServiceKind,
  ServiceSelection,
  SmallPetBandId,
} from './types'

export const CREMATION_CATALOG: CremationCatalog = {
  kind: 'cremation',
  weightBands: [
    { id: 'hasta-24', label: 'Hasta 24 kg', maxKg: 24 },
    { id: 'hasta-50', label: 'Hasta 50 kg', maxKg: 50 },
  ],
  modalities: [
    {
      id: 'colectiva',
      name: 'Cremación colectiva',
      characteristics: 'Sin devolución de cenizas',
      prices: { 'hasta-24': 190000, 'hasta-50': 230000 },
    },
    {
      id: 'individual',
      name: 'Cremación individual',
      characteristics: 'Con devolución de cenizas, certificado y urna',
      prices: { 'hasta-24': 210000, 'hasta-50': 250000 },
    },
  ],
}

export const BURIAL_CATALOG: BurialCatalog = {
  kind: 'burial',
  sizes: [
    {
      id: 'mini',
      name: 'Mini',
      weightLabel: '3 a 9 kilos',
      minKg: 3,
      maxKg: 9,
      premium: 220000,
      standard: 200000,
      economic: 180000,
      shared: 100000,
    },
    {
      id: 'pequeno',
      name: 'Pequeño',
      weightLabel: '10 a 19 kilos',
      minKg: 10,
      maxKg: 19,
      premium: 300000,
      standard: 280000,
      economic: 230000,
      shared: 140000,
    },
    {
      id: 'mediano',
      name: 'Mediano',
      weightLabel: '20 a 29 kilos',
      minKg: 20,
      maxKg: 29,
      premium: 380000,
      standard: 350000,
      economic: 280000,
      shared: 165000,
    },
    {
      id: 'grande',
      name: 'Grande',
      weightLabel: '30 a 50 kilos',
      minKg: 30,
      maxKg: 50,
      premium: 460000,
      standard: 400000,
      economic: 350000,
      shared: 180000,
    },
  ],
  plans: [
    {
      id: 'A',
      name: 'Plan A. Sepultura compartida',
      includes: [
        'Espacio de descanso colectivo (hasta 5 mascotas)',
        'Servicio de traslado de cuerpo',
        'Registro de la ubicación GPS de los restos de la mascota',
        'Posibilidad de visita por espacio de 1 año',
        'Placa colectiva',
        'Sepultura en bolsa ecológica biodegradable',
      ],
    },
    {
      id: 'B',
      name: 'Plan B. Sepultura individual económica',
      includes: [
        'Espacio de descanso individual',
        'Servicio de traslado del cuerpo',
        'Registro de la ubicación GPS de los restos de la mascota',
        'Identificación personalizada con placa individual',
        'Posibilidad de visitar el lugar por espacio de 1 ½ año',
        'Sepultura en ataúd ecológico para menores de 10 kilos; más de 10 kilos en bolsa ecológica biodegradable',
        'Mantenimiento anual incluido',
      ],
    },
    {
      id: 'C',
      name: 'Plan C. Sepultura individual estándar',
      includes: [
        'Parcela individual',
        'Servicio de traslado del cuerpo',
        'Registro de la ubicación GPS de los restos de la mascota',
        'Identificación con placa y nombre personalizada',
        'Posibilidad de visitar el lugar por espacio de 2 años',
        'Recuerdo conmemorativo',
        'Sepultura en ataúd ecológico para menores de 15 kilos; más de 15 kilos en bolsa biodegradable',
        'Guía de duelo',
        'Mantenimiento anual incluido',
      ],
    },
    {
      id: 'D',
      name: 'Plan D. Sepultura individual premium',
      includes: [
        'Parcela individual exclusiva de mayor tamaño y mejor ubicación, con posibilidad de elegir',
        'Traslado del cuerpo',
        'Registro GPS de la ubicación de la parcela',
        'Filmación y envío de video de la sepultura, opcional',
        'Sepultura en ataúd ecológico para menores de 19 kilos; más de 19 kilos en bolsa ecológica biodegradable',
        'Guía de duelo',
        'Posibilidad de visitar el lugar por espacio de 2 ½ años',
        'Placa de identificación con foto',
        'Ornamentación diferencial (árbol, arbusto, flores de temporada)',
        'Entrega de detalle recordatorio',
        'Celebración de aniversario',
        'Mantenimiento anual incluido',
      ],
    },
  ],
  smallPets: {
    note: 'Pequeñas mascotas (hasta 3 kilos). Igual que el servicio compartido y económico de mascotas de mayor peso.',
    individual: { 'hasta-1': 80000, 'hasta-2': 95000, 'hasta-3': 115000 },
    colectiva: { 'hasta-1': 65000, 'hasta-2': 80000, 'hasta-3': 95000 },
  },
}

export const PLANS_CATALOG = {
  kind: 'plans' as const,
  area: 'CABA',
  individual: {
    name: 'Plan Individual',
    price: 50000,
    billing: 'Pago anual único',
    coverage: [
      'Cobertura sin límite de edad',
      'Sepultura del plan económico, o cremación sin devolución de cenizas, hasta 20 kilos',
    ],
  },
  family: {
    name: 'Plan Familiar',
    price: 300000,
    billing: 'Un solo pago',
    coverage: [
      'Más de dos mascotas',
      'Sepultura del plan premium, o cremación sin devolución de cenizas, hasta 20 kilos, por un año y medio',
      'Si fallece una mascota de menos de 10 kilos, se cubre adicional otra mascota con el plan previsional anterior, sin límite de edad y por un año, sin carencia',
    ],
  },
  terms: [
    'La mascota afiliada debe estar viva. No hay exclusión por salud, peso ni edad.',
    'El contrato se formaliza en 72 horas hábiles. Después se pueden solicitar los servicios.',
    'Los planes se comercializan mediante un solo pago anual.',
    'La carencia rige solo el primer año: si el fallecimiento ocurre en el primer semestre, se abona un extra equivalente a dos veces el valor anual; si ocurre en el segundo semestre, un extra equivalente a una vez el valor anual. Ambos se suman al pago inicial del plan.',
    'Se puede renovar y pagar cada año para mantener la continuidad y superar las carencias del primer año.',
    'Desde la renovación del segundo año de afiliación, si el contrato está vigente, no hay carencias: el servicio se cumple al 100 % sin pagos adicionales.',
    'El pago puede ser electrónico o en efectivo en las oficinas.',
    'El plan no es transferible. El contrato va a nombre del propietario y de la mascota.',
    'Los planes sólo aplican para CABA.',
    'El servicio funerario está garantizado y respaldado por el contrato.',
  ],
}

export const COMPOSTING_CATALOG = {
  kind: 'composting' as const,
  reason: 'Próximamente, por permisos legales.',
  includes: [
    'Retiro de la mascota',
    'Proceso de compostaje individual',
    'Transformación mediante un proceso natural',
    'Entrega de una planta conmemorativa',
    'Matera personalizada con el nombre de la mascota',
  ],
  requirement:
    'Debe realizarse mediante instalaciones y operadores habilitados.',
}

const PLAN_PRICE_KEY: Record<
  BurialPlanId,
  'shared' | 'economic' | 'standard' | 'premium'
> = {
  A: 'shared',
  B: 'economic',
  C: 'standard',
  D: 'premium',
}

export function parseWeightKg(raw: string): number | null {
  const normalized = raw.trim().replace(',', '.')
  if (!normalized) return null
  const value = Number(normalized)
  if (!Number.isFinite(value) || value <= 0) return null
  return value
}

export function cremationBandForWeight(
  catalog: CremationCatalog,
  weightKg: number,
): CremationWeightBandId | null {
  const bands = [...catalog.weightBands].sort((a, b) => a.maxKg - b.maxKg)
  for (const band of bands) {
    if (weightKg <= band.maxKg) return band.id
  }
  return null
}

export function quoteCremation(
  catalog: CremationCatalog,
  modality: CremationModalityId,
  weightKg: number,
): { band: CremationWeightBandId; price: number; label: string } | null {
  const band = cremationBandForWeight(catalog, weightKg)
  if (!band) return null
  const modalityRow = catalog.modalities.find((item) => item.id === modality)
  if (!modalityRow) return null
  const bandRow = catalog.weightBands.find((item) => item.id === band)
  return {
    band,
    price: modalityRow.prices[band],
    label: `${modalityRow.name} · ${bandRow?.label ?? band}`,
  }
}

export function smallPetBandForWeight(weightKg: number): SmallPetBandId | null {
  if (weightKg <= 1) return 'hasta-1'
  if (weightKg <= 2) return 'hasta-2'
  if (weightKg <= 3) return 'hasta-3'
  return null
}

export function burialSizeForWeight(
  catalog: BurialCatalog,
  weightKg: number,
): BurialSizeId | null {
  const size = catalog.sizes.find(
    (row) => weightKg >= row.minKg && weightKg <= row.maxKg,
  )
  return size?.id ?? null
}

export function quoteBurial(
  catalog: BurialCatalog,
  selection: Extract<ServiceSelection, { kind: 'burial' | 'burial-small' }>,
): { price: number; label: string } | null {
  if (selection.kind === 'burial-small') {
    const expected = smallPetBandForWeight(selection.weightKg)
    if (expected !== selection.band) return null
    const price = catalog.smallPets[selection.smallKind][selection.band]
    const kindLabel =
      selection.smallKind === 'individual'
        ? 'Sepultura individual'
        : 'Sepultura colectiva (hasta 5 mascotas)'
    const bandLabel =
      selection.band === 'hasta-1'
        ? 'hasta 1 kilo'
        : selection.band === 'hasta-2'
          ? 'hasta 2 kilos'
          : 'hasta 3 kilos'
    return { price, label: `${kindLabel} · ${bandLabel}` }
  }

  const sizeId = burialSizeForWeight(catalog, selection.weightKg)
  if (sizeId !== selection.size) return null
  const size = catalog.sizes.find((row) => row.id === selection.size)
  const plan = catalog.plans.find((row) => row.id === selection.plan)
  if (!size || !plan) return null
  return {
    price: size[PLAN_PRICE_KEY[selection.plan]],
    label: `${plan.name} · ${size.name} (${size.weightLabel})`,
  }
}

export function quoteService(
  service: Service,
  selection: ServiceSelection | undefined,
): { amount: number; serviceName: string } {
  if (!service.purchasable || service.comingSoon) {
    throw new Error('Este servicio no se puede contratar.')
  }
  if (service.catalog.kind === 'cremation') {
    if (!selection || selection.kind !== 'cremation') {
      throw new Error('Elegí el peso y la modalidad de cremación.')
    }
    const quote = quoteCremation(
      service.catalog,
      selection.modality,
      selection.weightKg,
    )
    if (!quote) {
      throw new Error(
        'No hay un precio publicado para ese peso. Consultanos.',
      )
    }
    return {
      amount: quote.price,
      serviceName: `${service.name} · ${quote.label}`,
    }
  }
  if (service.catalog.kind === 'burial') {
    if (
      !selection ||
      (selection.kind !== 'burial' && selection.kind !== 'burial-small')
    ) {
      throw new Error('Elegí el peso y el plan de sepultura.')
    }
    const quote = quoteBurial(service.catalog, selection)
    if (!quote) {
      throw new Error(
        'No hay un precio publicado para ese peso. Consultanos.',
      )
    }
    return {
      amount: quote.price,
      serviceName: `${service.name} · ${quote.label}`,
    }
  }
  return { amount: service.price, serviceName: service.name }
}

export function lowestCatalogPrice(catalog: ServiceCatalog, fallback: number) {
  if (catalog.kind === 'cremation') {
    return Math.min(
      ...catalog.modalities.flatMap((modality) =>
        Object.values(modality.prices),
      ),
    )
  }
  if (catalog.kind === 'burial') {
    const matrix = catalog.sizes.flatMap((size) => [
      size.premium,
      size.standard,
      size.economic,
      size.shared,
    ])
    const small = [
      ...Object.values(catalog.smallPets.individual),
      ...Object.values(catalog.smallPets.colectiva),
    ]
    return Math.min(...matrix, ...small)
  }
  if (catalog.kind === 'plans') {
    return Math.min(catalog.individual.price, catalog.family.price)
  }
  return fallback
}

export function servicePriceLabel(service: Service): string {
  if (service.comingSoon) return 'Próximamente'
  if (service.catalog.kind === 'simple') return formatPrice(service.price)
  return `Desde ${formatPrice(service.price)}`
}

export function normalizeServiceCatalog(
  kind: ServiceKind,
  catalog: unknown,
): ServiceCatalog {
  if (catalog && typeof catalog === 'object' && 'kind' in catalog) {
    return catalog as ServiceCatalog
  }
  if (kind === 'cremation') return CREMATION_CATALOG
  if (kind === 'burial') return BURIAL_CATALOG
  if (kind === 'plans') return PLANS_CATALOG
  if (kind === 'composting') return COMPOSTING_CATALOG
  return { kind: 'simple' }
}

export function defaultKindFromSlug(slug: string): ServiceKind {
  if (slug === 'cremacion') return 'cremation'
  if (slug === 'sepultura-parque-memorial') return 'burial'
  if (slug === 'planes-previsionales') return 'plans'
  if (slug === 'compostaje-ecologico') return 'composting'
  return 'simple'
}
