import type { Faq, NewOrder, Order, OrderStatus, Service, Tribute } from '../types'
import type { SiteSettings } from '../site-settings'
import type { SitePhotos } from '../site-photos'
import type { LegalPage, LegalPageId } from '../legal-pages'
import type { ContactMessage, NewContactMessage } from '../contact-messages'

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
  remove(id: string): Promise<void>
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

export interface SitePhotosRepository {
  get(): Promise<SitePhotos>
  update(photos: SitePhotos): Promise<void>
}

export type FaqInput = Omit<Faq, 'id'> & { id?: string }

export interface FaqsRepository {
  list(options?: { includeUnpublished?: boolean }): Promise<Faq[]>
  get(id: string): Promise<Faq | undefined>
  save(input: FaqInput): Promise<string>
  remove(id: string): Promise<void>
  reorder(ids: string[]): Promise<void>
}

export interface ContactMessagesRepository {
  list(): Promise<ContactMessage[]>
  get(id: string): Promise<ContactMessage | undefined>
  create(input: NewContactMessage): Promise<ContactMessage>
  markRead(id: string): Promise<void>
}

export interface LegalPagesRepository {
  list(): Promise<LegalPage[]>
  get(id: LegalPageId): Promise<LegalPage>
  save(page: LegalPage): Promise<void>
}

export interface Repositories {
  services: ServicesRepository
  orders: OrdersRepository
  tributes: TributesRepository
  siteSettings: SiteSettingsRepository
  sitePhotos: SitePhotosRepository
  faqs: FaqsRepository
  contactMessages: ContactMessagesRepository
  legalPages: LegalPagesRepository
}