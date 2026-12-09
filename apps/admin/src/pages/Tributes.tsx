import { useReducer } from 'react'
import { Link } from 'react-router'
import { tributes, tributeYears } from '@jardin-amores/core'
import { buttonStyles } from '@jardin-amores/ui'

export function Tributes() {
  const [, refresh] = useReducer((count: number) => count + 1, 0)
  const list = tributes.list({ includeUnpublished: true })

  function toggle(id: string, field: 'published' | 'featured') {
    const tribute = tributes.get(id)
    if (!tribute) return
    tributes.save({ ...tribute, [field]: !tribute[field] })
    refresh()
  }

  return (
    <>
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-h2">Homenajes</h1>
          <p className="mt-2 max-w-[56ch] text-tinta-suave">
            Los homenajes que cargás acá aparecen en la web cuando los
            publicás. Los destacados se muestran en la portada.
          </p>
        </div>
        <Link to="/homenajes/nuevo" className={buttonStyles({ size: 'sm' })}>
          Cargar un homenaje
        </Link>
      </div>

      {list.length === 0 ? (
        <p className="mt-8 rounded-xl border border-borde-suave p-6 text-tinta-suave">
          Todavía no hay homenajes. Cargá el primero con las fotos y el texto
          que te envíe la familia.
        </p>
      ) : (
        <ul className="mt-8 flex flex-col gap-3">
          {list.map((tribute) => (
            <li
              key={tribute.id}
              className="flex flex-wrap items-center gap-x-5 gap-y-3 rounded-xl border border-borde-suave bg-blanco p-4"
            >
              <div className="h-20 w-16 shrink-0 overflow-hidden rounded-arco bg-salvia-clara">
                {tribute.photos[0] && (
                  <img
                    src={tribute.photos[0].url}
                    alt=""
                    className="h-full w-full object-cover"
                  />
                )}
              </div>
              <div className="min-w-0 flex-1">
                <Link to={`/homenajes/${tribute.id}`} className="enlace display text-h3">
                  {tribute.petName}
                </Link>
                <p className="mt-1.5 text-small text-tinta-suave">
                  {[tribute.species, tributeYears(tribute), tribute.family]
                    .filter(Boolean)
                    .join(', ')}
                </p>
              </div>
              <label className="flex min-h-11 items-center gap-2.5">
                <input
                  type="checkbox"
                  checked={tribute.published}
                  onChange={() => toggle(tribute.id, 'published')}
                  className="h-5 w-5 accent-bosque"
                />
                Publicado
              </label>
              <label className="flex min-h-11 items-center gap-2.5">
                <input
                  type="checkbox"
                  checked={tribute.featured}
                  onChange={() => toggle(tribute.id, 'featured')}
                  className="h-5 w-5 accent-bosque"
                />
                En la portada
              </label>
            </li>
          ))}
        </ul>
      )}
    </>
  )
}
