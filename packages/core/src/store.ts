import { seedOrders } from './data/orders'
import { seedServices } from './data/services'
import { seedTributes } from './data/tributes'
import { slugify } from './format'
import type {
  NewOrder,
  Order,
  OrderStatus,
  Service,
  Tribute,
} from './types'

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

function newId(prefix: string) {
  return `${prefix}-${Date.now().toString(36)}${Math.random().toString(36).slice(2, 6)}`
}

export const services = {
  list(options: { includeInactive?: boolean } = {}): Service[] {
    return read('services', seedServices)
      .filter((service) => options.includeInactive || service.active)
      .sort((a, b) => a.position - b.position)
  },
  getBySlug(slug: string): Service | undefined {
    return services.list().find((service) => service.slug === slug)
  },
  update(id: string, patch: Partial<Service>) {
    const all = read('services', seedServices)
    write(
      'services',
      all.map((service) =>
        service.id === id ? { ...service, ...patch } : service,
      ),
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
    const now = new Date().toISOString()
    const order: Order = {
      ...input,
      id: newId('ord'),
      code: `JA-${String(all.length + 1).padStart(4, '0')}`,
      serviceName: service.name,
      amount: service.price,
      status: 'pendiente_pago',
      charges: [],
      paymentId: null,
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
          amount,
          status: 'pendiente',
          paymentLink: `https://example.com/pago-demo/${chargeId}`,
          createdAt: new Date().toISOString(),
        },
      ],
    })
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
