import { Link } from 'react-router'
import { servicePriceLabel, type Service } from '@jardin-amores/core'
import { ServicioFoto } from '~/components/servicio-foto'

/** Servicios como un índice de catálogo: nombre, resumen y precio por fila. */
export function ServiciosLista({ services }: { services: Service[] }) {
  return (
    <ul className="border-t border-bosque/25">
      {services.map((service) => (
        <li key={service.id} className="border-b border-bosque/25">
          <Link
            to={`/servicios/${service.slug}`}
            viewTransition
            className="group grid gap-x-8 gap-y-3 py-8 no-underline transition-[padding,background-color] duration-300 ease-out md:grid-cols-[auto_1fr_auto] md:items-end md:py-10 [@media(hover:hover)]:hover:bg-salvia-clara/50 [@media(hover:hover)]:hover:px-5"
          >
            <div className="foto-zoom grano relative hidden aspect-[4/3] w-36 overflow-hidden rounded-lg bg-salvia-clara sm:block lg:w-44">
              <ServicioFoto
                service={service}
                sizes="11rem"
                widths={[320, 640]}
              />
            </div>
            <div>
              <h3 className="text-h2">{service.name}</h3>
              <p className="mt-3 max-w-[52ch] text-tinta-suave">
                {service.summary}
              </p>
            </div>
            <div className="flex items-baseline gap-5 md:flex-col md:items-end md:gap-1">
              <p className="display text-h3 text-bosque tabular-nums">
                {servicePriceLabel(service)}
              </p>
              <span className="enlace text-ui font-semibold">
                {service.comingSoon ? 'Ver detalle' : 'Ver el servicio'}
              </span>
            </div>
          </Link>
        </li>
      ))}
    </ul>
  )
}
