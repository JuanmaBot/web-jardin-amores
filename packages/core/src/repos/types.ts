import type { Faq, NewOrder, Order, OrderStatus, Service, Tribute } from '../types'
import type { SiteSettings } from '../site-settings'

export type ServiceInput = Omit<Service, 'id'> & { id?: string }

export interface ServicesRepository {
  list(options?: { includeInactive?: boolean }): Promise<Service[]>
  get(id: string): Promise<Service | undefined>
  getBySlug(slug: string): Promise<Service | undefined>
  save(input: ServiceInput): Promise<string>
  remove(id: string): Promise<void>
}

export interface OrdersRepository {
  list(): Promise<Order[]>
  get(id: string): Promise<Order | undefined>
  create(input: NewOrder): Promise<Order>
  update(id: string, patch: Partial<Order>): Promise<void>
  setStatus(id: string, status: OrderStatus): Promise<void>
  addCharge(id: string, concept: string, amount: number): Promise<void>
}

export type TributeInput = Omit<Tribute, 'id' | 'slug' | 'createdAt'> & {
  id?: string
}

export interface TributesRepository {
  list(options?: { includeUnpublished?: boolean }): Promise<Tribute[]>
  getBySlug(slug: string): Promise<Tribute | undefined>
  get(id: string): Promise<Tribute | undefined>
  save(input: TributeInput): Promise<string>
  remove(id: string): Promise<void>
}

export interface SiteSettingsRepository {
  get(): Promise<SiteSettings>
  update(patch: Partial<SiteSettings>): Promise<void>
}

export type FaqInput = Omit<Faq, 'id'> & { id?: string }

export interface FaqsRepository {
  list(options?: { includeUnpublished?: boolean }): Promise<Faq[]>
  get(id: string): Promise<Faq | undefined>
  save(input: FaqInput): Promise<string>
  remove(id: string): Promise<void>
  reorder(ids: string[]): Promise<void>
}

export interface Repositories {
  services: ServicesRepository
  orders: OrdersRepository
  tributes: TributesRepository
  siteSettings: SiteSettingsRepository
  faqs: FaqsRepository
}