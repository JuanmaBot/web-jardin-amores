import {
  defaultKindFromSlug,
  lowestCatalogPrice,
  normalizeServiceCatalog,
  quoteService,
} from './catalog'
import { faqs as seedFaqs } from './data/faqs'
import { seedOrders } from './data/orders'
import { seedServices } from './data/services'
import { seedTributes } from './data/tributes'
import { slugify } from './format'
import {
  defaultSiteSettings,
  mergeSiteSettings,
  type SiteSettings,
} from './site-settings'
import {
  defaultSitePhotos,
  mergeSitePhotos,
  type SitePhotos,
} from './site-photos'
import {
  LEGAL_PAGE_IDS,
  defaultLegalPages,
  mergeLegalPage,
  validateLegalPage,
  type LegalPage,
  type LegalPageId,
} from './legal-pages'
import type {
  Faq,
  NewOrder,
  Order,
  OrderStatus,
  Service,
  Tribute,
} from './types'
import {
  validateContactMessage,
  type ContactMessage,
  type NewContactMessage,
} from './contact-messages'

/**
 * Almacenamiento de demo: datos de ejemplo + cambios guardados en localStorage.
 * En el servidor solo existen los datos de ejemplo. Cuando se conecte Supabase,
 * este archivo es el único que hay que reemplazar.
 */
function read<T>(key: string, seed: T[]): T[] {
  if (typeof localStorage === 'undefined') return seed
  try {
    const raw = localStorage.getItem(`jda:${key}`)
    return raw ? (JSON.parse(raw) as T[]) : seed
  } catch {
    return seed
  }
}

function write<T>(key: string, value: T[]) {
  if (typeof localStorage === 'undefined') return
  localStorage.setItem(`jda:${key}`, JSON.stringify(value))
}

function readObject<T>(key: string, seed: T): T {
  if (typeof localStorage === 'undefined') return seed
  try {
    const raw = localStorage.getItem(`jda:${key}`)
    return raw ? ({ ...seed, ...JSON.parse(raw) } as T) : seed
  } catch {
    return seed
  }
}

function writeObject<T>(key: string, value: T) {
  if (typeof localStorage === 'undefined') return
  localStorage.setItem(`jda:${key}`, JSON.stringify(value))
}

function newId(prefix: string) {
  return `${prefix}-${Date.now().toString(36)}${Math.random().toString(36).slice(2, 6)}`
}

function hydrateService(service: Service): Service {
  const kind = service.kind ?? defaultKindFromSlug(service.slug)
  const catalog = normalizeServiceCatalog(kind, service.catalog)
  return {
    ...service,
    kind,
    catalog,
    purchasable: service.purchasable ?? (kind !== 'plans' && kind !== 'composting'),
    comingSoon: service.comingSoon ?? kind === 'composting',
    price:
      catalog.kind === 'simple'
        ? service.price
        : lowestCatalogPrice(catalog, service.price),
  }
}

export const services = {
  list(options: { includeInactive?: boolean } = {}): Service[] {
    return read('services', seedServices)
      .map(hydrateService)
      .filter((service) => options.includeInactive || service.active)
      .sort((a, b) => a.position - b.position)
  },
  getBySlug(slug: string): Service | undefined {
    return services
      .list({ includeInactive: true })
      .find((service) => service.slug === slug)
  },
  get(id: string): Service | undefined {
    return services
      .list({ includeInactive: true })
      .find((service) => service.id === id)
  },
  save(input: Omit<Service, 'id'> & { id?: string }) {
    const all = read('services', seedServices)
    if (input.id) {
      write(
        'services',
        all.map((service) =>
          service.id === input.id ? { ...service, ...input } : service,
        ),
      )
      return input.id
    }
    const takenSlugs = new Set(all.map((service) => service.slug))
    const base = slugify(input.name) || 'servicio'
    let slug = input.slug.trim() || base
    for (let n = 2; takenSlugs.has(slug); n += 1) {
      slug = `${input.slug.trim() ? `${slug}-${n}` : `${base}-${n}`}`
    }
    const id = newId('srv')
    const position =
      input.position ||
      Math.max(0, ...all.map((service) => service.position)) + 1
    write('services', [
      { ...input, id, slug, position } as Service,
      ...all,
    ])
    return id
  },
  remove(id: string) {
    write(
      'services',
      read('services', seedServices).filter((service) => service.id !== id),
    )
  },
}

export const orders = {
  list(): Order[] {
    return read('orders', seedOrders).sort((a, b) =>
      b.createdAt.localeCompare(a.createdAt),
    )
  },
  get(id: string): Order | undefined {
    return orders.list().find((order) => order.id === id)
  },
  create(input: NewOrder): Order {
    const all = read('orders', seedOrders)
    const service = services
      .list({ includeInactive: true })
      .find((item) => item.id === input.serviceId)
    if (!service) throw new Error('El servicio elegido no existe.')
    const quote = quoteService(service, input.selection)
    const now = new Date().toISOString()
    const order: Order = {
      ...input,
      id: newId('ord'),
      code: `JA-${String(all.length + 1).padStart(4, '0')}`,
      serviceName: quote.serviceName,
      amount: quote.amount,
      status: 'pendiente_pago',
      charges: [],
      paymentId: null,
      selection: input.selection ?? null,
      createdAt: now,
      updatedAt: now,
    }
    write('orders', [order, ...all])
    return order
  },
  update(id: string, patch: Partial<Order>) {
    const all = read('orders', seedOrders)
    write(
      'orders',
      all.map((order) =>
        order.id === id
          ? { ...order, ...patch, updatedAt: new Date().toISOString() }
          : order,
      ),
    )
  },
  setStatus(id: string, status: OrderStatus) {
    orders.update(id, { status })
  },
  addCharge(id: string, concept: string, amount: number) {
    const order = orders.get(id)
    if (!order) return
    const chargeId = newId('chg')
    orders.update(id, {
      charges: [
        ...order.charges,
        {
          id: chargeId,
          concept,
          amount: Math.round(amount),
          status: 'pendiente',
          paymentLink: `https://example.com/pago-demo/${chargeId}`,
          createdAt: new Date().toISOString(),
        },
      ],
    })
  },
  remove(id: string) {
    write(
      'orders',
      read('orders', seedOrders).filter((order) => order.id !== id),
    )
  },
}

export const tributes = {
  list(options: { includeUnpublished?: boolean } = {}): Tribute[] {
    return read('tributes', seedTributes)
      .filter((tribute) => options.includeUnpublished || tribute.published)
      .sort((a, b) => b.createdAt.localeCompare(a.createdAt))
  },
  getBySlug(slug: string): Tribute | undefined {
    return tributes.list().find((tribute) => tribute.slug === slug)
  },
  get(id: string): Tribute | undefined {
    return tributes
      .list({ includeUnpublished: true })
      .find((tribute) => tribute.id === id)
  },
  save(input: Omit<Tribute, 'id' | 'slug' | 'createdAt'> & { id?: string }) {
    const all = read('tributes', seedTributes)
    if (input.id) {
      write(
        'tributes',
        all.map((tribute) =>
          tribute.id === input.id ? { ...tribute, ...input } : tribute,
        ),
      )
      return input.id
    }
    const id = newId('trb')
    const base = slugify(input.petName) || 'homenaje'
    const taken = new Set(all.map((tribute) => tribute.slug))
    let slug = base
    for (let n = 2; taken.has(slug); n += 1) slug = `${base}-${n}`
    write('tributes', [
      { ...input, id, slug, createdAt: new Date().toISOString() } as Tribute,
      ...all,
    ])
    return id
  },
  remove(id: string) {
    write(
      'tributes',
      read('tributes', seedTributes).filter((tribute) => tribute.id !== id),
    )
  },
}

export const siteSettingsStore = {
  get(): SiteSettings {
    return mergeSiteSettings(readObject('site-settings', defaultSiteSettings))
  },
  update(patch: Partial<SiteSettings>) {
    writeObject('site-settings', mergeSiteSettings({ ...readObject('site-settings', defaultSiteSettings), ...patch }))
  },
}

export const sitePhotosStore = {
  get(): SitePhotos {
    return mergeSitePhotos(readObject('site-photos', defaultSitePhotos))
  },
  update(photos: SitePhotos) {
    writeObject('site-photos', mergeSitePhotos(photos))
  },
}

export const legalPagesStore = {
  get(id: LegalPageId): LegalPage {
    const stored = readObject('legal-pages', defaultLegalPages)
    return mergeLegalPage(id, stored[id])
  },
  list(): LegalPage[] {
    return LEGAL_PAGE_IDS.map((id) => legalPagesStore.get(id))
  },
  save(page: LegalPage) {
    const validated = validateLegalPage(page)
    if ('error' in validated) throw new Error(validated.error)
    const current = {
      terminos: legalPagesStore.get('terminos'),
      privacidad: legalPagesStore.get('privacidad'),
    }
    current[validated.id] = validated
    writeObject('legal-pages', current)
  },
}

export const contactMessages = {
  list(): ContactMessage[] {
    return read('contact-messages', [] as ContactMessage[]).sort((a, b) =>
      b.createdAt.localeCompare(a.createdAt),
    )
  },
  get(id: string): ContactMessage | undefined {
    return contactMessages.list().find((item) => item.id === id)
  },
  create(input: NewContactMessage): ContactMessage {
    const validated = validateContactMessage(input)
    if ('error' in validated) throw new Error(validated.error)
    const item: ContactMessage = {
      id: newId('msg'),
      ...validated,
      read: false,
      createdAt: new Date().toISOString(),
    }
    write('contact-messages', [item, ...read('contact-messages', [] as ContactMessage[])])
    return item
  },
  markRead(id: string) {
    write(
      'contact-messages',
      read('contact-messages', [] as ContactMessage[]).map((item) =>
        item.id === id ? { ...item, read: true } : item,
      ),
    )
  },
}

export const faqs = {
  list(options: { includeUnpublished?: boolean } = {}): Faq[] {
    return read('faqs', seedFaqs)
      .filter((faq) => options.includeUnpublished || faq.published)
      .sort((a, b) => a.sortOrder - b.sortOrder)
  },
  get(id: string): Faq | undefined {
    return faqs.list({ includeUnpublished: true }).find((faq) => faq.id === id)
  },
  save(input: Omit<Faq, 'id'> & { id?: string }) {
    const all = read('faqs', seedFaqs)
    const existing = input.id ? all.find((faq) => faq.id === input.id) : undefined
    if (existing && input.id) {
      write(
        'faqs',
        all.map((faq) => (faq.id === input.id ? { ...faq, ...input } : faq)),
      )
      return input.id
    }
    const taken = new Set(all.map((faq) => faq.id))
    const base = input.id?.trim() || slugify(input.question) || 'pregunta'
    let id = base
    for (let n = 2; taken.has(id); n += 1) id = `${base}-${n}`
    const sortOrder =
      input.sortOrder ||
      Math.max(0, ...all.map((faq) => faq.sortOrder)) + 1
    const rest = { ...input, id, sortOrder }
    write('faqs', [...all, rest as Faq])
    return id
  },
  remove(id: string) {
    write(
      'faqs',
      read('faqs', seedFaqs).filter((faq) => faq.id !== id),
    )
  },
  reorder(ids: string[]) {
    const all = read('faqs', seedFaqs)
    const order = new Map(ids.map((id, index) => [id, index + 1]))
    write(
      'faqs',
      all.map((faq) =>
        order.has(faq.id)
          ? { ...faq, sortOrder: order.get(faq.id)! }
          : faq,
      ),
    )
  },
}
