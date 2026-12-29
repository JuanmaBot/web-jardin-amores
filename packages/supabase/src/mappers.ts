import {
  defaultKindFromSlug,
  isLegalPageId,
  lowestCatalogPrice,
  mergeLegalPage,
  normalizeServiceCatalog,
  type ChargeStatus,
  type ContactMessage,
  type Faq,
  type LegalPage,
  type Order,
  type OrderCharge,
  type OrderStatus,
  type Service,
  type ServiceKind,
  type ServiceSelection,
  type Tribute,
  type TributePhoto,
} from '@jardin-amores/core'
import type { Json } from './database.types'

function stringArray(value: Json): string[] {
  if (!Array.isArray(value)) return []
  return value.filter((item): item is string => typeof item === 'string')
}

function asKind(value: string | null | undefined, slug: string): ServiceKind {
  if (
    value === 'cremation' ||
    value === 'burial' ||
    value === 'plans' ||
    value === 'composting' ||
    value === 'simple'
  ) {
    return value
  }
  return defaultKindFromSlug(slug)
}

function asSelection(value: Json | null | undefined): ServiceSelection | null {
  if (!value || typeof value !== 'object' || Array.isArray(value)) return null
  const kind = (value as { kind?: unknown }).kind
  if (kind === 'cremation' || kind === 'burial' || kind === 'burial-small') {
    return value as ServiceSelection
  }
  return null
}

export function rowToService(row: {
  id: string
  slug: string
  name: string
  summary: string
  description: Json
  includes: Json
  image_url: string
  image_alt: string
  price: number
  active: boolean
  position: number
  kind?: string | null
  purchasable?: boolean | null
  coming_soon?: boolean | null
  catalog?: Json | null
}): Service {
  const kind = asKind(row.kind, row.slug)
  const catalog = normalizeServiceCatalog(kind, row.catalog)
  return {
    id: row.id,
    slug: row.slug,
    name: row.name,
    summary: row.summary,
    description: stringArray(row.description),
    includes: stringArray(row.includes),
    imageUrl: row.image_url,
    imageAlt: row.image_alt,
    price:
      catalog.kind === 'simple'
        ? row.price
        : lowestCatalogPrice(catalog, row.price),
    active: row.active,
    position: row.position,
    kind,
    purchasable: row.purchasable ?? (kind !== 'plans' && kind !== 'composting'),
    comingSoon: row.coming_soon ?? kind === 'composting',
    catalog,
  }
}

export function rowToCharge(row: {
  id: string
  concept: string
  amount: number
  status: string
  payment_link: string
  created_at: string
}): OrderCharge {
  return {
    id: row.id,
    concept: row.concept,
    amount: row.amount,
    status: row.status as ChargeStatus,
    paymentLink: row.payment_link,
    createdAt: row.created_at,
  }
}

export function rowToOrder(
  row: {
    id: string
    code: string
    service_id: string
    service_name: string
    amount: number
    status: string
    customer_name: string
    customer_email: string
    customer_phone: string
    pet_name: string
    pet_species: string
    pickup_needed: boolean
    pickup_locality: string
    notes: string
    payment_id: string | null
    selection?: Json | null
    created_at: string
    updated_at: string
  },
  charges: OrderCharge[] = [],
): Order {
  return {
    id: row.id,
    code: row.code,
    serviceId: row.service_id,
    serviceName: row.service_name,
    amount: row.amount,
    status: row.status as OrderStatus,
    customer: {
      name: row.customer_name,
      email: row.customer_email,
      phone: row.customer_phone,
    },
    pet: { name: row.pet_name, species: row.pet_species },
    pickup: { needed: row.pickup_needed, locality: row.pickup_locality },
    notes: row.notes,
    charges,
    paymentId: row.payment_id,
    selection: asSelection(row.selection),
    createdAt: row.created_at,
    updatedAt: row.updated_at,
  }
}

export function photoPathToUrl(storagePath: string): string {
  if (storagePath.startsWith('data:') || storagePath.startsWith('http')) {
    return storagePath
  }
  return storagePath
}

export function rowToTribute(
  row: {
    id: string
    slug: string
    pet_name: string
    species: string
    year_from: number | null
    year_to: number | null
    epitaph: string
    story: Json
    family: string
    published: boolean
    featured: boolean
    order_id: string | null
    created_at: string
  },
  photos: TributePhoto[] = [],
): Tribute {
  return {
    id: row.id,
    slug: row.slug,
    petName: row.pet_name,
    species: row.species,
    yearFrom: row.year_from,
    yearTo: row.year_to,
    epitaph: row.epitaph,
    story: stringArray(row.story),
    family: row.family,
    photos,
    published: row.published,
    featured: row.featured,
    orderId: row.order_id,
    createdAt: row.created_at,
  }
}

export function rowToFaq(row: {
  id: string
  question: string
  answer: string
  sort_order: number
  published: boolean
}): Faq {
  return {
    id: row.id,
    question: row.question,
    answer: row.answer,
    sortOrder: row.sort_order,
    published: row.published,
  }
}

export function rowToContactMessage(row: {
  id: string
  name: string
  contact: string
  message: string
  is_read: boolean
  created_at: string
}): ContactMessage {
  return {
    id: row.id,
    name: row.name,
    contact: row.contact,
    message: row.message,
    read: row.is_read,
    createdAt: row.created_at,
  }
}

export function rowToLegalPage(row: {
  id: string
  title: string
  notice: string
  sections: Json
}): LegalPage | undefined {
  if (!isLegalPageId(row.id)) return undefined
  return mergeLegalPage(row.id, {
    id: row.id,
    title: row.title,
    notice: row.notice,
    sections: Array.isArray(row.sections)
      ? (row.sections as LegalPage['sections'])
      : [],
  })
}