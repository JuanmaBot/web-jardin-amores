export type DataSource = 'mock' | 'supabase'

export function getDataSource(): DataSource {
  const raw = import.meta.env.VITE_DATA_SOURCE
  return raw === 'supabase' ? 'supabase' : 'mock'
}

export function usesSupabase(): boolean {
  return getDataSource() === 'supabase'
}