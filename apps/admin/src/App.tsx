import { BrowserRouter, Navigate, Route, Routes } from 'react-router'
import { AuthProvider } from './auth/AuthProvider'
import { useAuth } from './auth/context'
import { Shell } from './components/Shell'
import { Dashboard } from './pages/Dashboard'
import { Login } from './pages/Login'
import { OrderDetail } from './pages/OrderDetail'
import { Orders } from './pages/Orders'
import { ServiceEdit } from './pages/ServiceEdit'
import { Services } from './pages/Services'
import { TributeEdit } from './pages/TributeEdit'
import { Faqs } from './pages/Faqs'
import { Images } from './pages/Images'
import { MessageDetail } from './pages/MessageDetail'
import { Messages } from './pages/Messages'
import { LegalPages } from './pages/LegalPages'
import { Settings } from './pages/Settings'
import { Tributes } from './pages/Tributes'

function Protected() {
  const { email, loading } = useAuth()
  if (loading) return <p className="p-10 text-tinta-suave">Cargando…</p>
  if (!email) return <Navigate to="/login" replace />
  return <Shell />
}

export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route element={<Protected />}>
            <Route index element={<Dashboard />} />
            <Route path="ordenes" element={<Orders />} />
            <Route path="ordenes/:id" element={<OrderDetail />} />
            <Route path="mensajes" element={<Messages />} />
            <Route path="mensajes/:id" element={<MessageDetail />} />
            <Route path="servicios" element={<Services />} />
            <Route path="servicios/nuevo" element={<ServiceEdit />} />
            <Route path="servicios/:id" element={<ServiceEdit />} />
            <Route path="homenajes" element={<Tributes />} />
            <Route path="homenajes/nuevo" element={<TributeEdit />} />
            <Route path="homenajes/:id" element={<TributeEdit />} />
            <Route path="imagenes" element={<Images />} />
            <Route path="configuracion" element={<Settings />} />
            <Route path="preguntas-frecuentes" element={<Faqs />} />
            <Route path="textos-legales" element={<LegalPages />} />
          </Route>
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </AuthProvider>
    </BrowserRouter>
  )
}
