import {
  defaultLegalPages,
  defaultSitePhotos,
  defaultSiteSettings,
  isLegalPageId,
  mergeLegalPage,
  mergeSitePhotos,
  mergeSiteSettings,
  lowestCatalogPrice,
  quoteService,
  slugify,
  validateContactMessage,
  validateLegalPage,
  validateSiteSettings,
  type FaqInput,
  type LegalPage,
  type LegalPageId,
  type NewContactMessage,
  type NewOrder,
  type Order,
  type OrderStatus,
  type Repositories,
  type ServiceInput,
  type SitePhotos,
  type SiteSettings,
  type Tribute,
  type TributeInput,
} from '@jardin-amores/core'
import { getSupabase } from './index'
import {
  photoPathToUrl,
  rowToCharge,
  rowToContactMessage,
  rowToFaq,
  rowToLegalPage,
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
    async get(id: string) {
      const { data, error } = await client()
        .from('services')
        .select('*')
        .eq('id', id)
        .maybeSingle()
      if (error) throw error
      return data ? rowToService(data) : undefined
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
    async save(input: ServiceInput) {
      const basePayload = {
        name: input.name,
        summary: input.summary,
        description: input.description,
        includes: input.includes,
        image_url: input.imageUrl,
        image_alt: input.imageAlt,
        price: lowestCatalogPrice(input.catalog, input.price),
        active: input.active,
        position: input.position,
        kind: input.kind,
        purchasable: input.purchasable,
        coming_soon: input.comingSoon,
        catalog: input.catalog as unknown as import('./database.types').Json & object,
        updated_at: new Date().toISOString(),
      }

      if (input.id) {
        const slug = input.slug.trim()
        const { error } = await client()
          .from('services')
          .update({ ...basePayload, slug })
          .eq('id', input.id)
        if (error) throw error
        return input.id
      }

      const { data: takenRows, error: slugError } = await client()
        .from('services')
        .select('slug')
      if (slugError) throw slugError
      const taken = new Set((takenRows ?? []).map((row) => row.slug))
      const base = slugify(input.name) || 'servicio'
      let slug = input.slug.trim() || base
      for (let n = 2; taken.has(slug); n += 1) slug = `${base}-${n}`

      const id = `srv-${slug}`
      const { error } = await client().from('services').insert({
        id,
        slug,
        ...basePayload,
        created_at: new Date().toISOString(),
      })
      if (error) throw error
      return id
    },
    async remove(id: string) {
      const { error } = await client().from('services').delete().eq('id', id)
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
      const { data, error } = await client()
        .from('orders')
        .select('*')
        .eq('id', id)
        .maybeSingle()
      if (!error && data) {
        const charges = await loadOrderCharges([id])
        return rowToOrder(data, charges.get(id) ?? [])
      }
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
      const quote = quoteService(rowToService(serviceRow), input.selection)

      const { data: codeData, error: codeError } = await client().rpc(
        'next_order_code',
      )
      if (codeError) throw codeError
      const code = String(codeData)

      const now = new Date().toISOString()
      const id = crypto.randomUUID()
      // Anon puede insertar, pero no hacer SELECT. El RETURNING de `.select()`
      // exige GRANT SELECT y termina en 401. Leemos después con el RPC público.
      const { error } = await client()
        .from('orders')
        .insert({
          id,
          code,
          service_id: input.serviceId,
          service_name: quote.serviceName,
          amount: quote.amount,
          selection: (input.selection ?? null) as unknown as import('./database.types').Json,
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
      if (error) throw error
      const order = await orderFromPublicRpc(id)
      if (!order) throw new Error('No pudimos guardar la orden.')
      return order
    },
    async update(id: string, patch: Partial<Order>) {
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
      const cents = Math.round(amount)
      if (!Number.isFinite(cents) || cents < 1) {
        throw new Error('El monto del cargo debe ser al menos $1.')
      }
      const conceptTrimmed = concept.trim()
      if (!conceptTrimmed) {
        throw new Error('Indicá el concepto del cargo.')
      }
      const chargeId = crypto.randomUUID()
      const { error } = await client().from('order_charges').insert({
        id: chargeId,
        order_id: id,
        concept: conceptTrimmed,
        amount: cents,
        status: 'pendiente',
        payment_link: `https://example.com/pago-demo/${chargeId}`,
      })
      if (error) throw error
    },
    async remove(id: string) {
      const { error } = await client().from('orders').delete().eq('id', id)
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

  const faqs = {
    async list(options: { includeUnpublished?: boolean } = {}) {
      let query = client().from('faqs').select('*').order('sort_order')
      if (!options.includeUnpublished) query = query.eq('published', true)
      const { data, error } = await query
      if (error) throw error
      return (data ?? []).map(rowToFaq)
    },
    async get(id: string) {
      const { data, error } = await client()
        .from('faqs')
        .select('*')
        .eq('id', id)
        .maybeSingle()
      if (error) throw error
      return data ? rowToFaq(data) : undefined
    },
    async save(input: FaqInput) {
      const payload = {
        question: input.question,
        answer: input.answer,
        sort_order: input.sortOrder,
        published: input.published,
        updated_at: new Date().toISOString(),
      }
      const existing = input.id ? await faqs.get(input.id) : undefined
      if (existing && input.id) {
        const { error } = await client()
          .from('faqs')
          .update(payload)
          .eq('id', input.id)
        if (error) throw error
        return input.id
      }
      const taken = new Set(
        ((await client().from('faqs').select('id')).data ?? []).map((row) => row.id),
      )
      const base = input.id?.trim() || slugify(input.question) || 'pregunta'
      let id = base
      for (let n = 2; taken.has(id); n += 1) id = `${base}-${n}`
      const { error } = await client().from('faqs').insert({
        id,
        ...payload,
        created_at: new Date().toISOString(),
      })
      if (error) throw error
      return id
    },
    async remove(id: string) {
      const { error } = await client().from('faqs').delete().eq('id', id)
      if (error) throw error
    },
    async reorder(ids: string[]) {
      await Promise.all(
        ids.map((id, index) =>
          client()
            .from('faqs')
            .update({ sort_order: index + 1, updated_at: new Date().toISOString() })
            .eq('id', id)
            .then(({ error }) => {
              if (error) throw error
            }),
        ),
      )
    },
  }

  const siteSettings = {
    async get(): Promise<SiteSettings> {
      const withSocials = await client()
        .from('site_settings')
        .select('whatsapp, phone_display, email, socials')
        .eq('id', 'default')
        .maybeSingle()
      if (!withSocials.error) {
        if (!withSocials.data) return defaultSiteSettings
        return mergeSiteSettings({
          whatsapp: withSocials.data.whatsapp,
          phoneDisplay: withSocials.data.phone_display,
          email: withSocials.data.email,
          socials: withSocials.data.socials as SiteSettings['socials'] | undefined,
        })
      }

      const { data, error } = await client()
        .from('site_settings')
        .select('whatsapp, phone_display, email')
        .eq('id', 'default')
        .maybeSingle()
      if (error) throw error
      if (!data) return defaultSiteSettings
      return mergeSiteSettings({
        whatsapp: data.whatsapp,
        phoneDisplay: data.phone_display,
        email: data.email,
      })
    },
    async update(patch: Partial<SiteSettings>) {
      const current = await siteSettings.get()
      const validated = validateSiteSettings({ ...current, ...patch })
      if ('error' in validated) throw new Error(validated.error)
      const { error } = await client()
        .from('site_settings')
        .update({
          whatsapp: validated.whatsapp,
          phone_display: validated.phoneDisplay,
          email: validated.email,
          socials: validated.socials,
          updated_at: new Date().toISOString(),
        })
        .eq('id', 'default')
      if (error) throw error
    },
  }

  const sitePhotos = {
    async get(): Promise<SitePhotos> {
      const { data, error } = await client()
        .from('site_settings')
        .select('site_photos')
        .eq('id', 'default')
        .maybeSingle()
      if (error) {
        console.error('[site-photos]', error)
        return defaultSitePhotos
      }
      if (!data) return defaultSitePhotos
      return mergeSitePhotos(
        data.site_photos as Partial<Record<string, { imageUrl?: string; imageAlt?: string }>>,
      )
    },
    async update(photos: SitePhotos) {
      const next = mergeSitePhotos(photos)
      const { error } = await client()
        .from('site_settings')
        .update({
          site_photos: next,
          updated_at: new Date().toISOString(),
        })
        .eq('id', 'default')
      if (error) throw error
    },
  }

  const contactMessages = {
    async list() {
      const { data, error } = await client()
        .from('contact_messages')
        .select('*')
        .order('created_at', { ascending: false })
      if (error) throw error
      return (data ?? []).map(rowToContactMessage)
    },
    async get(id: string) {
      const { data, error } = await client()
        .from('contact_messages')
        .select('*')
        .eq('id', id)
        .maybeSingle()
      if (error) throw error
      return data ? rowToContactMessage(data) : undefined
    },
    async create(input: NewContactMessage) {
      const validated = validateContactMessage(input)
      if ('error' in validated) throw new Error(validated.error)
      const createdAt = new Date().toISOString()
      const { error } = await client().from('contact_messages').insert({
        name: validated.name,
        contact: validated.contact,
        message: validated.message,
        is_read: false,
        created_at: createdAt,
      })
      if (error) throw error
      return {
        id: '',
        ...validated,
        read: false,
        createdAt,
      }
    },
    async markRead(id: string) {
      const { error } = await client()
        .from('contact_messages')
        .update({ is_read: true })
        .eq('id', id)
      if (error) throw error
    },
  }

  const legalPages = {
    async list(): Promise<LegalPage[]> {
      const { data, error } = await client()
        .from('legal_pages')
        .select('id, title, notice, sections')
      if (error) {
        console.error('[legal-pages]', error)
        return [
          mergeLegalPage('terminos', defaultLegalPages.terminos),
          mergeLegalPage('privacidad', defaultLegalPages.privacidad),
        ]
      }
      const byId = new Map(
        (data ?? [])
          .map(rowToLegalPage)
          .filter((page): page is LegalPage => Boolean(page))
          .map((page) => [page.id, page]),
      )
      return (['terminos', 'privacidad'] as LegalPageId[]).map(
        (id) => byId.get(id) ?? mergeLegalPage(id, defaultLegalPages[id]),
      )
    },
    async get(id: LegalPageId): Promise<LegalPage> {
      const { data, error } = await client()
        .from('legal_pages')
        .select('id, title, notice, sections')
        .eq('id', id)
        .maybeSingle()
      if (error) {
        console.error('[legal-pages]', error)
        return mergeLegalPage(id, defaultLegalPages[id])
      }
      if (!data) return mergeLegalPage(id, defaultLegalPages[id])
      return rowToLegalPage(data) ?? mergeLegalPage(id, defaultLegalPages[id])
    },
    async save(page: LegalPage) {
      const validated = validateLegalPage(page)
      if ('error' in validated) throw new Error(validated.error)
      if (!isLegalPageId(validated.id)) {
        throw new Error('Elegí un texto legal válido.')
      }
      const { error } = await client().from('legal_pages').upsert({
        id: validated.id,
        title: validated.title,
        notice: validated.notice,
        sections: validated.sections as unknown as import('./database.types').Json,
        updated_at: new Date().toISOString(),
      })
      if (error) {
        throw new Error(
          'No se pudieron guardar los textos legales. Si la tabla todavía no existe, aplicá la migración de la base de datos.',
        )
      }
    },
  }

  return { services, orders, tributes, siteSettings, sitePhotos, faqs, contactMessages, legalPages }
}