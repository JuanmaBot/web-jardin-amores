import { isSupabaseConfigured } from '@jardin-amores/supabase'
import './App.css'

function App() {
  return (
    <main className="page motion-fade-in-up">
      <header>
        <h1>Jardín Amores</h1>
        <p className="lead">Cementerio de mascotas</p>
      </header>
      <p>
        Sitio público en construcción. Próximamente: servicios, ubicación y
        contacto.
      </p>
      {!isSupabaseConfigured() && (
        <p className="hint" role="status">
          Supabase sin configurar: agregá las variables en <code>.env</code>.
        </p>
      )}
    </main>
  )
}

export default App