import { orders as mockOrders, services as mockServices, tributes as mockTributes } from '../store'
import type {
  OrdersRepository,
  Repositories,
  ServicesRepository,
  TributeInput,
  TributesRepository,
} from './types'

const services: ServicesRepository = {
  list: (options) => Promise.resolve(mockServices.list(options)),
  getBySlug: (slug) => Promise.resolve(mockServices.getBySlug(slug)),
  update: (id, patch) => Promise.resolve(mockServices.update(id, patch)),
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

export const mockRepositories: Repositories = { services, orders, tributes }