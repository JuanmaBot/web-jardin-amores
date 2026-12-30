export type ServiceKind =
  | 'cremation'
  | 'burial'
  | 'plans'
  | 'composting'
  | 'simple'

export type CremationModalityId = 'colectiva' | 'individual'
/** Id estable del tramo. Los tramos se pueden agregar o cambiar desde el admin. */
export type CremationWeightBandId = string
export type BurialSizeId = string
/** Id estable del plan. Los planes se pueden agregar o cambiar desde el admin. */
export type BurialPlanId = string
export type SmallPetBandId = string
export type SmallPetKind = 'individual' | 'colectiva'

export interface CremationCatalog {
  kind: 'cremation'
  weightBands: {
    id: CremationWeightBandId
    label: string
    maxKg: number
  }[]
  modalities: {
    id: CremationModalityId
    name: string
    characteristics: string
    /** Qué incluye esta modalidad, para la ficha del servicio. */
    includes: string[]
    prices: Record<CremationWeightBandId, number>
  }[]
}

export interface BurialCatalog {
  kind: 'burial'
  sizes: {
    id: BurialSizeId
    name: string
    weightLabel: string
    minKg: number
    maxKg: number
    /** Precio de cada plan, indexado por id del plan. */
    prices: Record<BurialPlanId, number>
  }[]
  plans: {
    id: BurialPlanId
    name: string
    /** Encabezado corto en la tabla de precios. */
    tableLabel: string
    includes: string[]
  }[]
  smallPets: {
    note: string
    bands: {
      id: SmallPetBandId
      label: string
      maxKg: number
    }[]
    individual: Record<SmallPetBandId, number>
    colectiva: Record<SmallPetBandId, number>
  }
}

export interface PlansCatalog {
  kind: 'plans'
  area: string
  individual: {
    name: string
    price: number
    billing: string
    coverage: string[]
  }
  family: {
    name: string
    price: number
    billing: string
    coverage: string[]
  }
  terms: string[]
}

export interface CompostingCatalog {
  kind: 'composting'
  reason: string
  includes: string[]
  requirement: string
}

export interface SimpleCatalog {
  kind: 'simple'
}

export type ServiceCatalog =
  | CremationCatalog
  | BurialCatalog
  | PlansCatalog
  | CompostingCatalog
  | SimpleCatalog

export interface Service {
  id: string
  slug: string
  name: string
  /** Una línea que resume el servicio en listados. */
  summary: string
  /** Párrafos de la página de detalle. */
  description: string[]
  includes: string[]
  /** URL de imagen (Cloudinary) o ruta estática del sitio. */
  imageUrl: string
  imageAlt: string
  /**
   * Precio de referencia en pesos argentinos, sin centavos.
   * En catálogos con matriz es el valor más bajo publicado (“desde”).
   */
  price: number
  active: boolean
  position: number
  kind: ServiceKind
  purchasable: boolean
  comingSoon: boolean
  catalog: ServiceCatalog
}

export type ServiceSelection =
  | {
      kind: 'cremation'
      modality: CremationModalityId
      weightKg: number
    }
  | {
      kind: 'burial'
      weightKg: number
      plan: BurialPlanId
      size: BurialSizeId
    }
  | {
      kind: 'burial-small'
      weightKg: number
      smallKind: SmallPetKind
      band: SmallPetBandId
    }

export type OrderStatus =
  | 'pendiente_pago'
  | 'pagada'
  | 'coordinada'
  | 'realizada'
  | 'cancelada'

export type ChargeStatus = 'pendiente' | 'pagado'

/** Cargo adicional a una orden, por ejemplo el traslado. */
export interface OrderCharge {
  id: string
  concept: string
  amount: number
  status: ChargeStatus
  paymentLink: string
  createdAt: string
}

export interface Order {
  id: string
  /** Código legible para la familia, por ejemplo JA-0042. */
  code: string
  serviceId: string
  serviceName: string
  amount: number
  status: OrderStatus
  customer: {
    name: string
    email: string
    phone: string
  }
  pet: {
    name: string
    species: string
  }
  pickup: {
    needed: boolean
    locality: string
  }
  notes: string
  charges: OrderCharge[]
  paymentId: string | null
  selection: ServiceSelection | null
  createdAt: string
  updatedAt: string
}

export type NewOrder = Pick<
  Order,
  'serviceId' | 'customer' | 'pet' | 'pickup' | 'notes'
> & {
  selection?: ServiceSelection
}

export interface TributePhoto {
  id: string
  url: string
  alt: string
}

export interface Tribute {
  id: string
  slug: string
  petName: string
  species: string
  yearFrom: number | null
  yearTo: number | null
  /** Frase corta que acompaña al nombre. */
  epitaph: string
  /** Texto de la familia, un párrafo por elemento. */
  story: string[]
  /** Firma, por ejemplo "Familia Benítez". */
  family: string
  photos: TributePhoto[]
  published: boolean
  featured: boolean
  orderId: string | null
  createdAt: string
}

export interface Faq {
  id: string
  question: string
  answer: string
  sortOrder: number
  published: boolean
}

export type PaymentStatus = 'approved' | 'pending' | 'rejected'
