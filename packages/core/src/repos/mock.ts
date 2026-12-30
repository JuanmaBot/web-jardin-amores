import {
  contactMessages as mockContactMessages,
  faqs as mockFaqs,
  orders as mockOrders,
  services as mockServices,
  legalPagesStore,
  sitePhotosStore,
  siteSettingsStore,
  tributes as mockTributes,
} from '../store'
import type { SitePhotos } from '../site-photos'
import type { SiteSettings } from '../site-settings'
import type { LegalPage, LegalPageId } from '../legal-pages'
import type {
  FaqInput,
  ContactMessagesRepository,
  FaqsRepository,
  LegalPagesRepository,
  OrdersRepository,
  Repositories,
  ServicesRepository,
  TributeInput,
  TributesRepository,
} from './types'
import type { NewContactMessage } from '../contact-messages'

const services: ServicesRepository = {
  list: (options) => Promise.resolve(mockServices.list(options)),
  get: (id) => Promise.resolve(mockServices.get(id)),
  getBySlug: (slug) => Promise.resolve(mockServices.getBySlug(slug)),
  save: (input) => Promise.resolve(mockServices.save(input)),
  remove: (id) => Promise.resolve(mockServices.remove(id)),
}

const orders: OrdersRepository = {
  list: () => Promise.resolve(mockOrders.list()),
  get: (id) => Promise.resolve(mockOrders.get(id)),
  create: (input) => Promise.resolve(mockOrders.create(input)),
  update: (id, patch) => Promise.resolve(mockOrders.update(id, patch)),
  setStatus: (id, status) => Promise.resolve(mockOrders.setStatus(id, status)),
  addCharge: (id, concept, amount) =>
    Promise.resolve(mockOrders.addCharge(id, concept, amount)),
  remove: (id) => Promise.resolve(mockOrders.remove(id)),
}

const tributes: TributesRepository = {
  list: (options) => Promise.resolve(mockTributes.list(options)),
  getBySlug: (slug) => Promise.resolve(mockTributes.getBySlug(slug)),
  get: (id) => Promise.resolve(mockTributes.get(id)),
  save: (input: TributeInput) => Promise.resolve(mockTributes.save(input)),
  remove: (id) => Promise.resolve(mockTributes.remove(id)),
}

const siteSettings = {
  get: () => Promise.resolve(siteSettingsStore.get()),
  update: (patch: Partial<SiteSettings>) =>
    Promise.resolve(siteSettingsStore.update(patch)),
}

const sitePhotos = {
  get: () => Promise.resolve(sitePhotosStore.get()),
  update: (photos: SitePhotos) => Promise.resolve(sitePhotosStore.update(photos)),
}

const faqs: FaqsRepository = {
  list: (options) => Promise.resolve(mockFaqs.list(options)),
  get: (id) => Promise.resolve(mockFaqs.get(id)),
  save: (input: FaqInput) => Promise.resolve(mockFaqs.save(input)),
  remove: (id) => Promise.resolve(mockFaqs.remove(id)),
  reorder: (ids) => Promise.resolve(mockFaqs.reorder(ids)),
}

const contactMessages: ContactMessagesRepository = {
  list: () => Promise.resolve(mockContactMessages.list()),
  get: (id) => Promise.resolve(mockContactMessages.get(id)),
  create: (input: NewContactMessage) =>
    Promise.resolve(mockContactMessages.create(input)),
  markRead: (id) => Promise.resolve(mockContactMessages.markRead(id)),
}

const legalPages: LegalPagesRepository = {
  list: () => Promise.resolve(legalPagesStore.list()),
  get: (id: LegalPageId) => Promise.resolve(legalPagesStore.get(id)),
  save: (page: LegalPage) => Promise.resolve(legalPagesStore.save(page)),
}

export const mockRepositories: Repositories = {
  services,
  orders,
  tributes,
  siteSettings,
  sitePhotos,
  faqs,
  contactMessages,
  legalPages,
}