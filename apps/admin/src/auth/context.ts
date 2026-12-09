import { createContext, useContext } from 'react'

export interface AuthValue {
  /** Email de quien inició sesión, o null si no hay sesión. */
  email: string | null
  loading: boolean
  /** true cuando no hay Supabase configurado y el acceso es de demostración. */
  demo: boolean
  signIn: (email: string, password: string) => Promise<string | null>
  signOut: () => Promise<void>
}

export const AuthContext = createContext<AuthValue | null>(null)

export function useAuth() {
  const value = useContext(AuthContext)
  if (!value) throw new Error('useAuth debe usarse dentro de AuthProvider')
  return value
}
