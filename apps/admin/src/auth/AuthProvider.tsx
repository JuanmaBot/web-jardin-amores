import { getSupabase, isSupabaseConfigured } from '@jardin-amores/supabase'
import { useCallback, useEffect, useMemo, useState, type ReactNode } from 'react'
import { AuthContext } from './context'

const DEMO_KEY = 'jda:admin-demo'

/**
 * Sesión del admin. Con Supabase configurado usa Supabase Auth.
 * Sin Supabase entra en modo demo: acepta cualquier email y contraseña y no
 * protege nada, por eso solo sirve para mostrar el diseño.
 */
export function AuthProvider({ children }: { children: ReactNode }) {
  const demo = !isSupabaseConfigured()
  const [email, setEmail] = useState<string | null>(() =>
    demo ? sessionStorage.getItem(DEMO_KEY) : null,
  )
  const [loading, setLoading] = useState(!demo)

  useEffect(() => {
    if (demo) return
    const supabase = getSupabase()
    supabase.auth.getSession().then(({ data }) => {
      setEmail(data.session?.user.email ?? null)
      setLoading(false)
    })
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      setEmail(session?.user.email ?? null)
    })
    return () => subscription.unsubscribe()
  }, [demo])

  const signIn = useCallback(
    async (userEmail: string, password: string) => {
      if (demo) {
        sessionStorage.setItem(DEMO_KEY, userEmail)
        setEmail(userEmail)
        return null
      }
      const { error } = await getSupabase().auth.signInWithPassword({
        email: userEmail,
        password,
      })
      return error ? 'El email o la contraseña no son correctos.' : null
    },
    [demo],
  )

  const signOut = useCallback(async () => {
    if (demo) sessionStorage.removeItem(DEMO_KEY)
    else await getSupabase().auth.signOut()
    setEmail(null)
  }, [demo])

  const value = useMemo(
    () => ({ email, loading, demo, signIn, signOut }),
    [email, loading, demo, signIn, signOut],
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}
