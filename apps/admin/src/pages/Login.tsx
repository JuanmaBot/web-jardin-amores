import { useState, type FormEvent } from 'react'
import { Navigate } from 'react-router'
import { Button, TextField, Wordmark } from '@jardin-amores/ui'
import { useAuth } from '../auth/context'

export function Login() {
  const { email, signIn, demo } = useAuth()
  const [error, setError] = useState<string | null>(null)
  const [submitting, setSubmitting] = useState(false)

  if (email) return <Navigate to="/" replace />

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = new FormData(event.currentTarget)
    setSubmitting(true)
    setError(null)
    const message = await signIn(
      String(form.get('email')),
      String(form.get('password')),
    )
    if (message) setError(message)
    setSubmitting(false)
  }

  return (
    <div className="grid min-h-dvh lg:grid-cols-2">
      <div className="hidden flex-col justify-between bg-bosque p-12 text-papel lg:flex">
        <Wordmark />
        <p className="display max-w-[14ch] text-h1 text-papel">
          El trabajo de cada día en el jardín.
        </p>
        <p className="text-small text-papel/70">Panel de administración</p>
      </div>

      <main className="flex items-center justify-center p-6">
        <div className="w-full max-w-sm">
          <Wordmark className="text-bosque lg:hidden" />
          <h1 className="mt-10 text-h2 lg:mt-0">Ingresar al panel</h1>
          {demo ? (
            <p className="mt-4 rounded-lg bg-fruto/35 px-4 py-3 text-small">
              Modo demo: entrás con cualquier email y contraseña. Con Supabase
              local y variables en <code className="text-caption">.env</code>,
              usá <strong>admin@jardin.local</strong> /{' '}
              <strong>localdev-admin</strong> (ver{' '}
              <code className="text-caption">docs/supabase-local.md</code>).
            </p>
          ) : (
            <p className="mt-4 text-small text-muted">
              Acceso solo para usuarios con perfil en{' '}
              <code className="text-caption">staff_profiles</code>.
            </p>
          )}
          <form onSubmit={onSubmit} className="mt-8 flex flex-col gap-5">
            <TextField
              label="Email"
              name="email"
              type="email"
              autoComplete="username"
              defaultValue={demo ? 'demo@jardin.example' : undefined}
              required
            />
            <TextField
              label="Contraseña"
              name="password"
              type="password"
              autoComplete="current-password"
              defaultValue={demo ? 'demo' : undefined}
              error={error ?? undefined}
              required
            />
            <Button type="submit" disabled={submitting} className="mt-2">
              {submitting ? 'Ingresando…' : 'Ingresar'}
            </Button>
          </form>
        </div>
      </main>
    </div>
  )
}
