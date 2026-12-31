import { data, Link } from 'react-router'
import { site } from '@jardin-amores/core'
import { BrandLockup, buttonStyles } from '@jardin-amores/ui'

export function loader() {
  return data(null, { status: 404 })
}

export function meta() {
  return [
    { title: `Página no encontrada | ${site.name}` },
    { name: 'robots', content: 'noindex' },
  ]
}

export default function NoEncontrada() {
  return (
    <div className="pagina flex min-h-[80dvh] flex-col items-start justify-center pb-24 pt-40">
      <BrandLockup className="h-40 w-auto max-w-full" />
      <h1 className="mt-8 text-h1">No encontramos esa página</h1>
      <p className="mt-5 max-w-[50ch] text-lead text-tinta-suave">
        Puede que el enlace esté mal escrito o que la página ya no exista.
      </p>
      <div className="mt-9 flex flex-wrap gap-3">
        <Link to="/" viewTransition className={buttonStyles()}>
          Volver al inicio
        </Link>
        <Link
          to="/servicios"
          viewTransition
          className={buttonStyles({ variant: 'secondary' })}
        >
          Ver los servicios
        </Link>
      </div>
    </div>
  )
}
