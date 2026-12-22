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
  /** Precio en pesos argentinos, sin centavos. */
  price: number
  active: boolean
  position: number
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
  createdAt: string
  updatedAt: string
}

export type NewOrder = Pick<
  Order,
  'serviceId' | 'customer' | 'pet' | 'pickup' | 'notes'
>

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
