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
      includes: [
        'Sin devolución de cenizas',
        'Precio según el peso: hasta 24 kg o hasta 50 kg',
      ],
      prices: { 'hasta-24': 190000, 'hasta-50': 230000 },
    },
    {
      id: 'individual',
      name: 'Cremación individual',
      characteristics: 'Con devolución de cenizas, certificado y urna',
      includes: [
        'Devolución de las cenizas',
        'Certificado',
        'Urna',
        'Precio según el peso: hasta 24 kg o hasta 50 kg',
      ],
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
      prices: { A: 100000, B: 180000, C: 200000, D: 220000 },
    },
    {
      id: 'pequeno',
      name: 'Pequeño',
      weightLabel: '10 a 19 kilos',
      minKg: 10,
      maxKg: 19,
      prices: { A: 140000, B: 230000, C: 280000, D: 300000 },
    },
    {
      id: 'mediano',
      name: 'Mediano',
      weightLabel: '20 a 29 kilos',
      minKg: 20,
      maxKg: 29,
      prices: { A: 165000, B: 280000, C: 350000, D: 380000 },
    },
    {
      id: 'grande',
      name: 'Grande',
      weightLabel: '30 a 50 kilos',
      minKg: 30,
      maxKg: 50,
      prices: { A: 180000, B: 350000, C: 400000, D: 460000 },
    },
  ],
  plans: [
    {
      id: 'A',
      name: 'Plan A. Sepultura compartida',
      tableLabel: 'P. compartida',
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
      tableLabel: 'PI económica',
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
      tableLabel: 'PI estándar',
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
      tableLabel: 'PI premium',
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
    bands: [
      { id: 'hasta-1', label: 'Hasta 1 kilo', maxKg: 1 },
      { id: 'hasta-2', label: 'Hasta 2 kilos', maxKg: 2 },
      { id: 'hasta-3', label: 'Hasta 3 kilos', maxKg: 3 },
    ],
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

const LEGACY_PLAN_PRICE_KEY: Record<
  string,
  'shared' | 'economic' | 'standard' | 'premium'
> = {
  A: 'shared',
  B: 'economic',
  C: 'standard',
  D: 'premium',
}

const LEGACY_TABLE_RANK: Record<string, number> = {
  A: 0,
  B: 1,
  C: 2,
  D: 3,
}

function finitePrice(value: unknown): number | null {
  const amount = typeof value === 'number' ? value : Number(value)
  return Number.isFinite(amount) ? amount : null
}

export function burialPlanPrice(
  size: BurialCatalog['sizes'][number],
  planId: BurialPlanId,
) {
  const fromMap = finitePrice(size.prices?.[planId])
  if (fromMap != null) return fromMap
  const legacyKey = LEGACY_PLAN_PRICE_KEY[planId]
  if (legacyKey) {
    const legacy = finitePrice(
      (size as unknown as Record<string, unknown>)[legacyKey],
    )
    if (legacy != null) return legacy
  }
  return 0
}

/** Orden de columnas: compartida, económica, estándar, premium; planes nuevos al final. */
export function burialPlansForPriceTable(plans: BurialCatalog['plans']) {
  return plans
    .map((plan, index) => ({ plan, index }))
    .sort((a, b) => {
      const rankA = LEGACY_TABLE_RANK[a.plan.id]
      const rankB = LEGACY_TABLE_RANK[b.plan.id]
      if (rankA != null && rankB != null) return rankA - rankB
      if (rankA != null) return -1
      if (rankB != null) return 1
      return a.index - b.index
    })
    .map((item) => item.plan)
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

export function smallPetBandForWeight(
  catalog: BurialCatalog,
  weightKg: number,
): SmallPetBandId | null {
  const bands = [...catalog.smallPets.bands].sort((a, b) => a.maxKg - b.maxKg)
  for (const band of bands) {
    if (weightKg <= band.maxKg) return band.id
  }
  return null
}

export function cremationMaxKg(catalog: CremationCatalog): number | null {
  if (catalog.weightBands.length === 0) return null
  return Math.max(...catalog.weightBands.map((band) => band.maxKg))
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
    const expected = smallPetBandForWeight(catalog, selection.weightKg)
    if (expected !== selection.band) return null
    const price = catalog.smallPets[selection.smallKind][selection.band]
    if (!price) return null
    const kindLabel =
      selection.smallKind === 'individual'
        ? 'Sepultura individual'
        : 'Sepultura colectiva (hasta 5 mascotas)'
    const bandLabel =
      catalog.smallPets.bands.find((band) => band.id === selection.band)?.label ??
      selection.band
    return { price, label: `${kindLabel} · ${bandLabel}` }
  }

  const sizeId = burialSizeForWeight(catalog, selection.weightKg)
  if (sizeId !== selection.size) return null
  const size = catalog.sizes.find((row) => row.id === selection.size)
  const plan = catalog.plans.find((row) => row.id === selection.plan)
  if (!size || !plan) return null
  const price = burialPlanPrice(size, selection.plan)
  if (!price) return null
  return {
    price,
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
    const matrix = catalog.sizes.flatMap((size) =>
      catalog.plans.map((plan) => burialPlanPrice(size, plan.id)),
    )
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

export function serviceKindLabel(kind: ServiceKind): string {
  if (kind === 'cremation') return 'Cremación por peso'
  if (kind === 'burial') return 'Sepultura por peso'
  if (kind === 'plans') return 'Planes previsionales'
  if (kind === 'composting') return 'Compostaje (próximamente)'
  return 'Precio único'
}

export function catalogForKind(kind: ServiceKind): ServiceCatalog {
  if (kind === 'cremation') return structuredClone(CREMATION_CATALOG)
  if (kind === 'burial') return structuredClone(BURIAL_CATALOG)
  if (kind === 'plans') return structuredClone(PLANS_CATALOG)
  if (kind === 'composting') return structuredClone(COMPOSTING_CATALOG)
  return { kind: 'simple' }
}

export function flagsForKind(kind: ServiceKind): {
  purchasable: boolean
  comingSoon: boolean
} {
  if (kind === 'plans') return { purchasable: false, comingSoon: false }
  if (kind === 'composting') return { purchasable: false, comingSoon: true }
  return { purchasable: true, comingSoon: false }
}

function asRecord(value: unknown): Record<string, unknown> | null {
  if (!value || typeof value !== 'object' || Array.isArray(value)) return null
  return value as Record<string, unknown>
}

function normalizeCremation(raw: Record<string, unknown>): CremationCatalog {
  const bandsRaw = Array.isArray(raw.weightBands) ? raw.weightBands : []
  const weightBands = bandsRaw
    .map((item) => {
      const row = asRecord(item)
      if (!row || typeof row.id !== 'string') return null
      const maxKg = Number(row.maxKg)
      if (!Number.isFinite(maxKg) || maxKg <= 0) return null
      return {
        id: row.id,
        label: typeof row.label === 'string' && row.label.trim() ? row.label : `Hasta ${maxKg} kg`,
        maxKg,
      }
    })
    .filter((item): item is CremationCatalog['weightBands'][number] => item != null)

  const bands = weightBands.length > 0 ? weightBands : CREMATION_CATALOG.weightBands
  const modalitiesRaw = Array.isArray(raw.modalities) ? raw.modalities : []
  const modalities = CREMATION_CATALOG.modalities.map((fallback) => {
    const found = modalitiesRaw
      .map((item) => asRecord(item))
      .find((item) => item?.id === fallback.id)
    const pricesRaw = asRecord(found?.prices) ?? {}
    const prices: Record<string, number> = {}
    for (const band of bands) {
      const value = Number(pricesRaw[band.id])
      prices[band.id] = Number.isFinite(value) && value > 0 ? value : fallback.prices[band.id] ?? 0
    }
    const includesRaw = Array.isArray(found?.includes) ? found.includes : []
    const includes = includesRaw
      .filter((entry): entry is string => typeof entry === 'string')
      .map((entry) => entry.trim())
      .filter(Boolean)
    return {
      id: fallback.id,
      name: typeof found?.name === 'string' && found.name.trim() ? found.name : fallback.name,
      characteristics:
        typeof found?.characteristics === 'string' && found.characteristics.trim()
          ? found.characteristics
          : fallback.characteristics,
      includes: includes.length > 0 ? includes : fallback.includes,
      prices,
    }
  })

  return { kind: 'cremation', weightBands: bands, modalities }
}

function normalizeBurialPlans(raw: Record<string, unknown>): BurialCatalog['plans'] {
  const plansRaw = Array.isArray(raw.plans) ? raw.plans : []
  const plans = plansRaw
    .map((item) => {
      const row = asRecord(item)
      if (!row || typeof row.id !== 'string' || !row.id.trim()) return null
      const fallback = BURIAL_CATALOG.plans.find((plan) => plan.id === row.id)
      const includes = Array.isArray(row.includes)
        ? row.includes
            .filter((entry): entry is string => typeof entry === 'string')
            .map((entry) => entry.trim())
            .filter(Boolean)
        : []
      const name =
        typeof row.name === 'string' && row.name.trim()
          ? row.name.trim()
          : (fallback?.name ?? row.id)
      const tableLabel =
        typeof row.tableLabel === 'string' && row.tableLabel.trim()
          ? row.tableLabel.trim()
          : (fallback?.tableLabel ?? name)
      return {
        id: row.id,
        name,
        tableLabel,
        includes: includes.length > 0 ? includes : (fallback?.includes ?? []),
      }
    })
    .filter((item): item is BurialCatalog['plans'][number] => item != null)

  return plans.length > 0 ? plans : BURIAL_CATALOG.plans
}

function normalizeBurialSizePrices(
  row: Record<string, unknown>,
  plans: BurialCatalog['plans'],
  sizeId: string,
): Record<string, number> {
  const pricesRaw = asRecord(row.prices)
  const fallback = BURIAL_CATALOG.sizes.find((size) => size.id === sizeId)
  const prices: Record<string, number> = {}
  for (const plan of plans) {
    const fromMap = pricesRaw ? Number(pricesRaw[plan.id]) : Number.NaN
    if (Number.isFinite(fromMap) && fromMap > 0) {
      prices[plan.id] = fromMap
      continue
    }
    const legacyKey = LEGACY_PLAN_PRICE_KEY[plan.id]
    const legacy = legacyKey ? Number(row[legacyKey]) : Number.NaN
    if (Number.isFinite(legacy) && legacy > 0) {
      prices[plan.id] = legacy
      continue
    }
    prices[plan.id] = fallback?.prices[plan.id] ?? 0
  }
  return prices
}

function normalizeBurial(raw: Record<string, unknown>): BurialCatalog {
  const plans = normalizeBurialPlans(raw)
  const sizesRaw = Array.isArray(raw.sizes) ? raw.sizes : []
  const sizes = sizesRaw
    .map((item) => {
      const row = asRecord(item)
      if (!row || typeof row.id !== 'string') return null
      const minKg = Number(row.minKg)
      const maxKg = Number(row.maxKg)
      if (!Number.isFinite(minKg) || !Number.isFinite(maxKg)) return null
      return {
        id: row.id,
        name: typeof row.name === 'string' ? row.name : row.id,
        weightLabel:
          typeof row.weightLabel === 'string' && row.weightLabel.trim()
            ? row.weightLabel
            : `${minKg} a ${maxKg} kilos`,
        minKg,
        maxKg,
        prices: normalizeBurialSizePrices(row, plans, row.id),
      }
    })
    .filter((item): item is BurialCatalog['sizes'][number] => item != null)

  const smallRaw = asRecord(raw.smallPets) ?? {}
  const bandsRaw = Array.isArray(smallRaw.bands) ? smallRaw.bands : []
  let bands = bandsRaw
    .map((item) => {
      const row = asRecord(item)
      if (!row || typeof row.id !== 'string') return null
      const maxKg = Number(row.maxKg)
      if (!Number.isFinite(maxKg) || maxKg <= 0) return null
      return {
        id: row.id,
        label: typeof row.label === 'string' && row.label.trim() ? row.label : `Hasta ${maxKg} kg`,
        maxKg,
      }
    })
    .filter((item): item is BurialCatalog['smallPets']['bands'][number] => item != null)

  const individualRaw = asRecord(smallRaw.individual) ?? {}
  const colectivaRaw = asRecord(smallRaw.colectiva) ?? {}
  if (bands.length === 0) {
    bands = BURIAL_CATALOG.smallPets.bands.filter(
      (band) => band.id in individualRaw || band.id in colectivaRaw,
    )
    if (bands.length === 0) bands = BURIAL_CATALOG.smallPets.bands
  }

  const individual: Record<string, number> = {}
  const colectiva: Record<string, number> = {}
  for (const band of bands) {
    individual[band.id] = Number(individualRaw[band.id]) || BURIAL_CATALOG.smallPets.individual[band.id] || 0
    colectiva[band.id] = Number(colectivaRaw[band.id]) || BURIAL_CATALOG.smallPets.colectiva[band.id] || 0
  }

  return {
    kind: 'burial',
    sizes: sizes.length > 0 ? sizes : BURIAL_CATALOG.sizes,
    plans,
    smallPets: {
      note:
        typeof smallRaw.note === 'string' && smallRaw.note.trim()
          ? smallRaw.note
          : BURIAL_CATALOG.smallPets.note,
      bands,
      individual,
      colectiva,
    },
  }
}

export function normalizeServiceCatalog(
  kind: ServiceKind,
  catalog: unknown,
): ServiceCatalog {
  const raw = asRecord(catalog)
  const catalogKind =
    raw?.kind === 'cremation' ||
    raw?.kind === 'burial' ||
    raw?.kind === 'plans' ||
    raw?.kind === 'composting' ||
    raw?.kind === 'simple'
      ? raw.kind
      : kind
  if (catalogKind === 'cremation') return normalizeCremation(raw ?? {})
  if (catalogKind === 'burial') return normalizeBurial(raw ?? {})
  if (catalogKind === 'plans') {
    return raw?.kind === 'plans' ? (raw as unknown as ServiceCatalog) : PLANS_CATALOG
  }
  if (catalogKind === 'composting') {
    return raw?.kind === 'composting'
      ? (raw as unknown as ServiceCatalog)
      : COMPOSTING_CATALOG
  }
  return { kind: 'simple' }
}

export function defaultKindFromSlug(slug: string): ServiceKind {
  if (slug === 'cremacion') return 'cremation'
  if (slug === 'sepultura-parque-memorial') return 'burial'
  if (slug === 'planes-previsionales') return 'plans'
  if (slug === 'compostaje-ecologico') return 'composting'
  return 'simple'
}
