import {
  faqs as mockFaqs,
  orders as mockOrders,
  services as mockServices,
  siteSettingsStore,
  tributes as mockTributes,
} from '../store'
import type { SiteSettings } from '../site-settings'
import type {
  FaqInput,
  FaqsRepository,
  OrdersRepository,
  Repositories,
  ServicesRepository,
  TributeInput,
  TributesRepository,
} from './types'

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

const faqs: FaqsRepository = {
  list: (options) => Promise.resolve(mockFaqs.list(options)),
  get: (id) => Promise.resolve(mockFaqs.get(id)),
  save: (input: FaqInput) => Promise.resolve(mockFaqs.save(input)),
  remove: (id) => Promise.resolve(mockFaqs.remove(id)),
  reorder: (ids) => Promise.resolve(mockFaqs.reorder(ids)),
}

export const mockRepositories: Repositories = {
  services,
  orders,
  tributes,
  siteSettings,
  faqs,
}