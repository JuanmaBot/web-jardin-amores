import { useEffect, useState } from 'react'
import { Link } from 'react-router'
import { formatDateTime, type ContactMessage } from '@jardin-amores/core'
import { useRepoOutlet } from '../data/context'

export function Messages() {
  const { repos } = useRepoOutlet()
  const [list, setList] = useState<ContactMessage[] | null>(null)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    void repos.contactMessages
      .list()
      .then(setList)
      .catch((cause: unknown) => {
        setError(
          cause instanceof Error
            ? cause.message
            : 'No pudimos cargar los mensajes.',
        )
        setList([])
      })
  }, [repos])

  return (
    <>
      <h1 className="text-h2">Mensajes</h1>
      <p className="mt-2 max-w-[60ch] text-tinta-suave">
        Consultas enviadas desde el formulario de contacto de la web.
      </p>

      {error && (
        <p role="alert" className="mt-6 rounded-lg bg-fruto/40 px-4 py-3 text-small">
          {error}
        </p>
      )}

      <div className="mt-8">
        {list === null ? (
          <p className="text-tinta-suave">Cargando mensajes…</p>
        ) : list.length === 0 ? (
          <p className="rounded-xl border border-borde-suave p-6 text-tinta-suave">
            Todavía no hay mensajes. Cuando alguien escriba desde la página de
            contacto, va a aparecer acá.
          </p>
        ) : (
          <div className="overflow-x-auto rounded-xl border border-borde-suave bg-blanco">
            <table className="w-full min-w-[42rem] border-collapse text-left">
              <thead>
                <tr className="border-b border-borde-suave text-small text-tinta-suave">
                  <th scope="col" className="px-5 py-3 font-semibold">
                    De
                  </th>
                  <th scope="col" className="px-5 py-3 font-semibold">
                    Mensaje
                  </th>
                  <th scope="col" className="px-5 py-3 font-semibold">
                    Fecha
                  </th>
                  <th scope="col" className="px-5 py-3 font-semibold">
                    Estado
                  </th>
                </tr>
              </thead>
              <tbody>
                {list.map((item) => (
                  <tr
                    key={item.id}
                    className="border-b border-borde-suave last:border-0"
                  >
                    <td className="px-5 py-4 align-top">
                      <Link
                        to={`/mensajes/${item.id}`}
                        className="enlace font-semibold"
                      >
                        {item.name}
                      </Link>
                      <p className="text-small text-tinta-suave break-all">
                        {item.contact}
                      </p>
                    </td>
                    <td className="max-w-sm px-5 py-4 align-top">
                      <p className="line-clamp-2">{item.message}</p>
                    </td>
                    <td className="px-5 py-4 align-top text-small tabular-nums">
                      {formatDateTime(item.createdAt)}
                    </td>
                    <td className="px-5 py-4 align-top">
                      <span
                        className={
                          item.read
                            ? 'inline-flex items-center whitespace-nowrap rounded-full border border-borde px-3 py-1 text-small font-semibold text-tinta-suave'
                            : 'inline-flex items-center whitespace-nowrap rounded-full bg-salvia px-3 py-1 text-small font-semibold text-tinta'
                        }
                      >
                        {item.read ? 'Leído' : 'Sin leer'}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </>
  )
}
