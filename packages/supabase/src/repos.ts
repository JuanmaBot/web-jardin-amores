import { slugify } from '@jardin-amores/core'
import type {
  NewOrder,
  Order,
  OrderStatus,
  Repositories,
  Service,
  Tribute,
  TributeInput,
} from '@jardin-amores/core'
import { getSupabase } from './index'
import {
  photoPathToUrl,
  rowToCharge,
  rowToOrder,
  rowToService,
  rowToTribute,
} from './mappers'

function client() {
  return getSupabase()
}

async function loadTributePhotos(tributeIds: string[]) {
  if (tributeIds.length === 0) return new Map<string, Tribute['photos']>()
  const { data, error } = await client()
    .from('tribute_photos')
    .select('*')
    .in('tribute_id', tributeIds)
    .order('position')
  if (error) throw error
  const map = new Map<string, Tribute['photos']>()
  for (const row of data ?? []) {
    const list = map.get(row.tribute_id) ?? []
    list.push({
      id: row.id,
      url: photoPathToUrl(row.storage_path),
      alt: row.alt,
    })
    map.set(row.tribute_id, list)
  }
  return map
}

async function loadOrderCharges(orderIds: string[]) {
  if (orderIds.length === 0) return new Map<string, Order['charges']>()
  const { data, error } = await client()
    .from('order_charges')
    .select('*')
    .in('order_id', orderIds)
    .order('created_at')
  if (error) throw error
  const map = new Map<string, Order['charges']>()
  for (const row of data ?? []) {
    const list = map.get(row.order_id) ?? []
    list.push(rowToCharge(row))
    map.set(row.order_id, list)
  }
  return map
}

async function orderFromPublicRpc(id: string): Promise<Order | undefined> {
  const { data, error } = await client().rpc('get_order_public', {
    p_order_id: id,
  })
  if (error) throw error
  if (!data || typeof data !== 'object') return undefined
  const payload = data as { order: Record<string, unknown> | null; charges: unknown }
  if (!payload.order) return undefined
  const row = payload.order as Parameters<typeof rowToOrder>[0]
  const charges = Array.isArray(payload.charges)
    ? (payload.charges as Parameters<typeof rowToCharge>[0][]).map(rowToCharge)
    : []
  return rowToOrder(row, charges)
}

export function createSupabaseRepositories(): Repositories {
  const services = {
    async list(options: { includeInactive?: boolean } = {}) {
      let query = client().from('services').select('*').order('position')
      if (!options.includeInactive) query = query.eq('active', true)
      const { data, error } = await query
      if (error) throw error
      return (data ?? []).map(rowToService)
    },
    async getBySlug(slug: string) {
      const { data, error } = await client()
        .from('services')
        .select('*')
        .eq('slug', slug)
        .maybeSingle()
      if (error) throw error
      return data ? rowToService(data) : undefined
    },
    async update(id: string, patch: Partial<Service>) {
      const { error } = await client()
        .from('services')
        .update({
          ...(patch.name !== undefined && { name: patch.name }),
          ...(patch.summary !== undefined && { summary: patch.summary }),
          ...(patch.description !== undefined && { description: patch.description }),
          ...(patch.includes !== undefined && { includes: patch.includes }),
          ...(patch.price !== undefined && { price: patch.price }),
          ...(patch.active !== undefined && { active: patch.active }),
          ...(patch.position !== undefined && { position: patch.position }),
        })
        .eq('id', id)
      if (error) throw error
    },
  }

  const orders = {
    async list() {
      const { data, error } = await client()
        .from('orders')
        .select('*')
        .order('created_at', { ascending: false })
      if (error) throw error
      const rows = data ?? []
      const charges = await loadOrderCharges(rows.map((row) => row.id))
      return rows.map((row) => rowToOrder(row, charges.get(row.id) ?? []))
    },
    async get(id: string) {
      return orderFromPublicRpc(id)
    },
    async create(input: NewOrder) {
      const { data: serviceRow, error: serviceError } = await client()
        .from('services')
        .select('*')
        .eq('id', input.serviceId)
        .maybeSingle()
      if (serviceError) throw serviceError
      if (!serviceRow) throw new Error('El servicio elegido no existe.')

      const { data: codeData, error: codeError } = await client().rpc(
        'next_order_code',
      )
      if (codeError) throw codeError
      const code = String(codeData)

      const now = new Date().toISOString()
      const { data, error } = await client()
        .from('orders')
        .insert({
          code,
          service_id: input.serviceId,
          service_name: serviceRow.name,
          amount: serviceRow.price,
          status: 'pendiente_pago',
          customer_name: input.customer.name,
          customer_email: input.customer.email,
          customer_phone: input.customer.phone,
          pet_name: input.pet.name,
          pet_species: input.pet.species,
          pickup_needed: input.pickup.needed,
          pickup_locality: input.pickup.locality,
          notes: input.notes,
          payment_id: null,
          created_at: now,
          updated_at: now,
        })
        .select('*')
        .single()
      if (error) throw error
      return rowToOrder(data, [])
    },
    async update(id: string, patch: Partial<Order>) {
      if (patch.status === 'pagada' && patch.paymentId) {
        const { error } = await client().rpc('complete_demo_payment', {
          p_order_id: id,
          p_payment_id: patch.paymentId,
        })
        if (error) throw error
        return
      }
      const { error } = await client()
        .from('orders')
        .update({
          updated_at: new Date().toISOString(),
          ...(patch.status !== undefined && { status: patch.status }),
          ...(patch.paymentId !== undefined && { payment_id: patch.paymentId }),
        })
        .eq('id', id)
      if (error) throw error
    },
    async setStatus(id: string, status: OrderStatus) {
      const { error } = await client()
        .from('orders')
        .update({ status, updated_at: new Date().toISOString() })
        .eq('id', id)
      if (error) throw error
    },
    async addCharge(id: string, concept: string, amount: number) {
      const chargeId = crypto.randomUUID()
      const { error } = await client().from('order_charges').insert({
        id: chargeId,
        order_id: id,
        concept,
        amount,
        status: 'pendiente',
        payment_link: `https://example.com/pago-demo/${chargeId}`,
      })
      if (error) throw error
    },
  }

  const tributes = {
    async list(options: { includeUnpublished?: boolean } = {}) {
      let query = client()
        .from('tributes')
        .select('*')
        .order('created_at', { ascending: false })
      if (!options.includeUnpublished) query = query.eq('published', true)
      const { data, error } = await query
      if (error) throw error
      const rows = data ?? []
      const photos = await loadTributePhotos(rows.map((row) => row.id))
      return rows.map((row) => rowToTribute(row, photos.get(row.id) ?? []))
    },
    async getBySlug(slug: string) {
      const { data, error } = await client()
        .from('tributes')
        .select('*')
        .eq('slug', slug)
        .maybeSingle()
      if (error) throw error
      if (!data) return undefined
      const photos = await loadTributePhotos([data.id])
      return rowToTribute(data, photos.get(data.id) ?? [])
    },
    async get(id: string) {
      const { data, error } = await client()
        .from('tributes')
        .select('*')
        .eq('id', id)
        .maybeSingle()
      if (error) throw error
      if (!data) return undefined
      const photos = await loadTributePhotos([data.id])
      return rowToTribute(data, photos.get(data.id) ?? [])
    },
    async save(input: TributeInput) {
      const story = input.story
      const basePayload = {
        pet_name: input.petName,
        species: input.species,
        year_from: input.yearFrom,
        year_to: input.yearTo,
        epitaph: input.epitaph,
        story,
        family: input.family,
        published: input.published,
        featured: input.featured,
        order_id: input.orderId,
        updated_at: new Date().toISOString(),
      }

      let tributeId = input.id
      let slug: string

      if (tributeId) {
        const { data: existing, error: readError } = await client()
          .from('tributes')
          .select('slug')
          .eq('id', tributeId)
          .single()
        if (readError) throw readError
        slug = existing.slug
        const { error } = await client()
          .from('tributes')
          .update(basePayload)
          .eq('id', tributeId)
        if (error) throw error
      } else {
        const { data: takenRows, error: slugError } = await client()
          .from('tributes')
          .select('slug')
        if (slugError) throw slugError
        const taken = new Set((takenRows ?? []).map((row) => row.slug))
        const base = slugify(input.petName) || 'homenaje'
        slug = base
        for (let n = 2; taken.has(slug); n += 1) slug = `${base}-${n}`
        const { data, error } = await client()
          .from('tributes')
          .insert({
            ...basePayload,
            slug,
            created_at: new Date().toISOString(),
          })
          .select('id')
          .single()
        if (error) throw error
        tributeId = data.id
      }

      await client().from('tribute_photos').delete().eq('tribute_id', tributeId)
      if (input.photos.length > 0) {
        const { error: photoError } = await client().from('tribute_photos').insert(
          input.photos.map((photo, index) => ({
            tribute_id: tributeId,
            storage_path: photo.url,
            alt: photo.alt,
            position: index,
          })),
        )
        if (photoError) throw photoError
      }

      return tributeId
    },
    async remove(id: string) {
      const { error } = await client().from('tributes').delete().eq('id', id)
      if (error) throw error
    },
  }

  return { services, orders, tributes }
}