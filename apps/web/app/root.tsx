import {
  isRouteErrorResponse,
  Link,
  Links,
  Meta,
  Outlet,
  Scripts,
  ScrollRestoration,
} from 'react-router'
import { buttonStyles } from '@jardin-amores/ui'
import type { Route } from './+types/root'
import './app.css'

export const links: Route.LinksFunction = () => [
  { rel: 'icon', href: '/icon.png', type: 'image/png' },
  { rel: 'apple-touch-icon', href: '/apple-touch-icon.png' },
]

export function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es-AR">
      <head>
        <meta charSet="utf-8" />
        <meta
          name="viewport"
          content="width=device-width, initial-scale=1, viewport-fit=cover"
        />
        <meta name="theme-color" content="#f5f0e3" />
        <Meta />
        <Links />
      </head>
      <body>
        {children}
        <ScrollRestoration />
        <Scripts />
      </body>
    </html>
  )
}

export default function App() {
  return <Outlet />
}

export function ErrorBoundary({ error }: Route.ErrorBoundaryProps) {
  const notFound = isRouteErrorResponse(error) && error.status === 404
  return (
    <main className="pagina flex min-h-dvh flex-col items-start justify-center gap-6 py-24">
      <h1 className="text-h1">
        {notFound ? 'No encontramos esa página' : 'Algo no salió bien'}
      </h1>
      <p className="max-w-[52ch] text-lead text-tinta-suave">
        {notFound
          ? 'Puede que el enlace esté mal escrito o que la página ya no exista.'
          : 'No pudimos mostrar esta página. Probá de nuevo en unos minutos.'}
      </p>
      <Link to="/" className={buttonStyles()}>
        Volver al inicio
      </Link>
    </main>
  )
}
