import { usesSupabase } from '../data-source'
import { mockRepositories } from './mock'
import type { Repositories } from './types'

let cached: Repositories | null = null

/** Repositorios según `VITE_DATA_SOURCE` (mock | supabase). */
export async function getRepositories(): Promise<Repositories> {
  if (cached) return cached
  if (usesSupabase()) {
    const { createSupabaseRepositories } = await import(
      '@jardin-amores/supabase/repos'
    )
    cached = createSupabaseRepositories()
  } else {
    cached = mockRepositories
  }
  return cached
}

export function resetRepositoriesForTests() {
  cached = null
}

export type {
  FaqInput,
  FaqsRepository,
  OrdersRepository,
  Repositories,
  ServiceInput,
  ServicesRepository,
  SitePhotosRepository,
  SiteSettingsRepository,
  TributeInput,
  TributesRepository,
  ContactMessagesRepository,
  LegalPagesRepository,
} from './types'