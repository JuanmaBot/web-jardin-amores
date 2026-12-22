import { NavLink, Outlet } from 'react-router'
import { cx, Wordmark } from '@jardin-amores/ui'
import { usesSupabase } from '@jardin-amores/core'
import { useAuth } from '../auth/context'
import { useRepositories } from '../data/useRepositories'

const NAV = [
  { to: '/', label: 'Inicio', end: true },
  { to: '/ordenes', label: 'Órdenes' },
  { to: '/servicios', label: 'Servicios y precios' },
  { to: '/homenajes', label: 'Homenajes' },
]

export function Shell() {
  const { email, demo, signOut } = useAuth()
  const { repos, loading, error, reload } = useRepositories()

  return (
    <div className="min-h-dvh lg:grid lg:grid-cols-[17rem_1fr]">
      <aside className="flex flex-col gap-6 bg-bosque px-5 py-5 text-papel lg:sticky lg:top-0 lg:h-dvh lg:py-7">
        <Wordmark className="text-papel" />
        <nav aria-label="Principal" className="lg:flex-1">
          <ul className="flex gap-1 overflow-x-auto lg:flex-col">
            {NAV.map((item) => (
              <li key={item.to}>
                <NavLink
                  to={item.to}
                  end={item.end}
                  className={({ isActive }) =>
                    cx(
                      'flex min-h-11 items-center whitespace-nowrap rounded-lg px-3.5 font-semibold no-underline transition-colors',
                      isActive
                        ? 'bg-papel text-bosque'
                        : 'text-papel/85 [@media(hover:hover)]:hover:bg-papel/10',
                    )
                  }
                >
                  {item.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>
        <div className="hidden text-small text-papel/75 lg:block">
          <p className="truncate">{email}</p>
          <button
            type="button"
            onClick={() => void signOut()}
            className="mt-1 min-h-11 underline decoration-papel/40 underline-offset-4"
          >
            Cerrar sesión
          </button>
        </div>
      </aside>

      <div className="min-w-0">
        {demo ? (
          <p className="bg-fruto/35 px-6 py-2.5 text-small text-tinta lg:px-10">
            Modo demo: los datos son de ejemplo y los cambios se guardan solo
            en este navegador.
          </p>
        ) : (
          usesSupabase() && (
            <p className="bg-salvia-clara px-6 py-2.5 text-small text-tinta lg:px-10">
              Datos en Supabase local (Postgres + RLS).
            </p>
          )
        )}
        <main className="mx-auto max-w-5xl px-6 py-10 lg:px-10 lg:py-12">
          {loading && <p className="text-tinta-suave">Cargando datos…</p>}
          {error && (
            <p className="rounded-lg bg-fruto/40 px-4 py-3 text-small">{error}</p>
          )}
          {repos && !loading && !error && (
            <Outlet context={{ repos, reload }} />
          )}
        </main>
        <p className="px-6 pb-8 lg:hidden">
          <button
            type="button"
            onClick={() => void signOut()}
            className="enlace min-h-11"
          >
            Cerrar sesión
          </button>
        </p>
      </div>
    </div>
  )
}
