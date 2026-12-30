import { useEffect, useState } from 'react'
import { Link } from 'react-router'
import { serviceKindLabel, servicePriceLabel, type Service } from '@jardin-amores/core'
import { cloudinaryTransformUrl } from '@jardin-amores/media'
import { buttonStyles } from '@jardin-amores/ui'
import { useRepoOutlet } from '../data/context'

export function Services() {
  const { repos } = useRepoOutlet()
  const [list, setList] = useState<Service[]>([])

  useEffect(() => {
    void repos.services.list({ includeInactive: true }).then(setList)
  }, [repos])

  return (
    <>
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-h2">Servicios y precios</h1>
          <p className="mt-2 max-w-[56ch] text-tinta-suave">
            Cada categoría tiene su página en la web. Cremación y sepultura se
            cotizan por peso; los planes previsionales y el compostaje no se
            contratan como un servicio con un único precio.
          </p>
        </div>
        <Link to="/servicios/nuevo" className={buttonStyles({ size: 'sm' })}>
          Agregar servicio
        </Link>
      </div>

      {list.length === 0 ? (
        <p className="mt-8 rounded-xl border border-borde-suave p-6 text-tinta-suave">
          Todavía no hay servicios cargados.
        </p>
      ) : (
        <ul className="mt-8 flex flex-col gap-3">
          {list.map((service) => (
            <li
              key={service.id}
              className="flex flex-wrap items-center gap-x-5 gap-y-3 rounded-xl border border-borde-suave bg-blanco p-4"
            >
              <div className="h-16 w-24 shrink-0 overflow-hidden rounded-lg bg-salvia-clara">
                {service.imageUrl && (
                  <img
                    src={cloudinaryTransformUrl(service.imageUrl, { width: 240 })}
                    alt=""
                    className="h-full w-full object-cover"
                  />
                )}
              </div>
              <div className="min-w-0 flex-1">
                <Link to={`/servicios/${service.id}`} className="enlace display text-h3">
                  {service.name}
                </Link>
                <p className="mt-1.5 text-small text-tinta-suave">
                  /servicios/{service.slug}
                  {' · '}
                  {serviceKindLabel(service.kind)}
                  {!service.active && ' · Oculto en la web'}
                </p>
              </div>
              <p className="display text-h3 tabular-nums text-bosque">
                {servicePriceLabel(service)}
              </p>
            </li>
          ))}
        </ul>
      )}
    </>
  )
}