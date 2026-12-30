import { usesSupabase } from '@jardin-amores/core'
import { getSupabase, isSupabaseConfigured } from '@jardin-amores/supabase'
import { useCallback, useEffect, useMemo, useState, type ReactNode } from 'react'
import { AuthContext } from './context'

const DEMO_KEY = 'jda:admin-demo'

async function hasStaffProfile(): Promise<boolean> {
  const supabase = getSupabase()
  const {
    data: { user },
  } = await supabase.auth.getUser()
  if (!user) return false
  const { data, error } = await supabase
    .from('staff_profiles')
    .select('user_id')
    .eq('user_id', user.id)
    .maybeSingle()
  if (error) {
    console.error('staff_profiles', error)
    return false
  }
  return Boolean(data)
}

/**
 * Sesión del admin. Con Supabase configurado usa Supabase Auth y exige perfil staff.
 * Sin Supabase entra en modo demo: acepta cualquier email y contraseña y no
 * protege nada, por eso solo sirve para mostrar el diseño.
 */
export function AuthProvider({ children }: { children: ReactNode }) {
  const demo = !usesSupabase() || !isSupabaseConfigured()
  const [email, setEmail] = useState<string | null>(() =>
    demo ? sessionStorage.getItem(DEMO_KEY) : null,
  )
  const [loading, setLoading] = useState(!demo)

  useEffect(() => {
    if (demo) return
    const supabase = getSupabase()
    supabase.auth.getSession().then(async ({ data }) => {
      const sessionEmail = data.session?.user.email ?? null
      if (!sessionEmail) {
        setEmail(null)
        setLoading(false)
        return
      }
      const allowed = await hasStaffProfile()
      if (!allowed) {
        await getSupabase().auth.signOut()
        setEmail(null)
      } else {
        setEmail(sessionEmail)
      }
      setLoading(false)
    })
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange(async (_event, session) => {
      const sessionEmail = session?.user.email ?? null
      if (!sessionEmail) {
        setEmail(null)
        return
      }
      const allowed = await hasStaffProfile()
      if (!allowed) {
        await getSupabase().auth.signOut()
        setEmail(null)
      } else {
        setEmail(sessionEmail)
      }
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
      if (error) return 'El email o la contraseña no son correctos.'
      const allowed = await hasStaffProfile()
      if (!allowed) {
        await getSupabase().auth.signOut()
        setEmail(null)
        return 'Tu usuario no tiene acceso al panel.'
      }
      setEmail(userEmail)
      return null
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