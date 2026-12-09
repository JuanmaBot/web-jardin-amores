import {
  getSupabase,
  isSupabaseConfigured,
} from '@jardin-amores/supabase'
import type { Session } from '@supabase/supabase-js'
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react'

type AuthContextValue = {
  session: Session | null
  loading: boolean
  configured: boolean
  signIn: (email: string, password: string) => Promise<string | null>
  signOut: () => Promise<void>
}

const AuthContext = createContext<AuthContextValue | null>(null)

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const configured = isSupabaseConfigured()
  const [session, setSession] = useState<Session | null>(null)
  const [loading, setLoading] = useState(configured)

  useEffect(() => {
    if (!configured) return
    const supabase = getSupabase()
    supabase.auth.getSession().then(({ data }) => {
      setSession(data.session)
      setLoading(false)
    })
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, next) => {
      setSession(next)
    })
    return () => subscription.unsubscribe()
  }, [configured])

  const signIn = useCallback(async (email: string, password: string) => {
    if (!configured) {
      return 'Configurá Supabase en .env antes de iniciar sesión.'
    }
    const { error } = await getSupabase().auth.signInWithPassword({
      email,
      password,
    })
    return error?.message ?? null
  }, [configured])

  const signOut = useCallback(async () => {
    if (configured) await getSupabase().auth.signOut()
    setSession(null)
  }, [configured])

  const value = useMemo(
    () => ({ session, loading, configured, signIn, signOut }),
    [session, loading, configured, signIn, signOut],
  )

  return (
    <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
  )
}

// eslint-disable-next-line react-refresh/only-export-components -- hook compartido
export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth debe usarse dentro de AuthProvider')
  return ctx
}