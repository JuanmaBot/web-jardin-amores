import { getRepositories } from '@jardin-amores/core'
import { cx } from '@jardin-amores/ui'
import { CabeceraPagina } from '~/components/cabecera-pagina'
import { CierreContacto } from '~/components/cierre-contacto'
import { HomenajeTarjeta } from '~/components/homenaje-tarjeta'
import { ogImageFromMatches, seo } from '~/seo'
import type { Route } from './+types/homenajes'

export async function loader() {
  const repos = await getRepositories()
  return { tributes: await repos.tributes.list() }
}

export function meta({ matches }: Route.MetaArgs) {
  return seo({
    title: 'Homenajes a las mascotas del jardín',
    description:
      'Recuerdos, fotos y palabras de las familias para las mascotas que descansan en El Jardín de mis Amores.',
    path: '/homenajes',
    image: ogImageFromMatches(matches),
  })
}

export default function Homenajes({ loaderData }: Route.ComponentProps) {
  return (
    <>
      <CabeceraPagina
        title="Homenajes"
        lead="Un lugar para recordarlos. Cada homenaje lo escribe la familia y lo publicamos nosotros, con el cuidado que merece."
      />
      <section className="pagina pb-28 lg:pb-44">
        {loaderData.tributes.length === 0 ? (
          <p className="text-lead text-tinta-suave">
            Todavía no hay homenajes publicados. Si tu mascota descansa en el
            jardín, escribinos y preparamos el suyo.
          </p>
        ) : (
          <ul className="grid gap-x-8 gap-y-16 sm:grid-cols-2 lg:grid-cols-3 lg:gap-x-12 lg:gap-y-8">
            {loaderData.tributes.map((tribute, index) => (
              <li
                key={tribute.id}
                // La columna del medio baja un tramo para romper la grilla.
                className={cx(index % 3 === 1 && 'lg:mt-24', 'lg:pb-16')}
              >
                <HomenajeTarjeta tribute={tribute} />
              </li>
            ))}
          </ul>
        )}
      </section>
      <CierreContacto
        title="¿Querés recordar a tu mascota acá?"
        text="Mandanos sus fotos y unas palabras. Armamos el homenaje con vos y lo publicamos cuando estés conforme."
      />
    </>
  )
}
