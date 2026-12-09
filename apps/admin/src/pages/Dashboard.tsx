import { useAuth } from '../auth/AuthProvider'

export function Dashboard() {
  const { signOut, session } = useAuth()

  return (
    <main className="page">
      <header className="bar">
        <h1>Panel de administración</h1>
        <button type="button" onClick={() => void signOut()}>
          Cerrar sesión
        </button>
      </header>
      <p>Bienvenido{session?.user.email ? `, ${session.user.email}` : ''}.</p>
      <p className="muted">
        Acá irán altas de mascotas, lotes y contenido del sitio público.
      </p>
    </main>
  )
}