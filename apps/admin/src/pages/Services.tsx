import { useEffect, useState, type FormEvent } from 'react'
import { formatPrice, type Service } from '@jardin-amores/core'
import { Button, TextAreaField, TextField } from '@jardin-amores/ui'
import { useRepoOutlet } from '../data/context'

export function Services() {
  const { repos, reload } = useRepoOutlet()
  const [savedId, setSavedId] = useState<string | null>(null)
  const [list, setList] = useState<Service[]>([])

  useEffect(() => {
    void repos.services.list({ includeInactive: true }).then(setList)
  }, [repos])

  async function save(id: string, event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = new FormData(event.currentTarget)
    const price = Number(String(form.get('price')).replace(/\D/g, ''))
    if (!price) return
    await repos.services.update(id, {
      name: String(form.get('name')).trim(),
      summary: String(form.get('summary')).trim(),
      price,
      active: form.get('active') === 'on',
    })
    setSavedId(id)
    reload()
  }

  return (
    <>
      <h1 className="text-h2">Servicios y precios</h1>
      <p className="mt-2 max-w-[60ch] text-tinta-suave">
        Lo que cambies acá es lo que ven las familias en la web. Los precios
        son finales y no incluyen el traslado.
      </p>

      <div className="mt-8 flex flex-col gap-6">
        {list.map((service) => (
          <form
            key={service.id}
            onSubmit={(event) => void save(service.id, event)}
            className="rounded-xl border border-borde-suave bg-blanco p-6"
          >
            <div className="grid gap-5 lg:grid-cols-[1fr_12rem]">
              <TextField label="Nombre" name="name" defaultValue={service.name} required />
              <TextField
                label="Precio en pesos"
                name="price"
                inputMode="numeric"
                defaultValue={service.price}
                hint={`Hoy: ${formatPrice(service.price)}`}
                required
              />
            </div>
            <TextAreaField
              label="Resumen"
              name="summary"
              rows={2}
              defaultValue={service.summary}
              hint="Una o dos líneas. Aparece en el listado de servicios."
              required
              className="mt-5"
            />
            <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-3">
              <label className="flex min-h-11 items-center gap-3">
                <input
                  type="checkbox"
                  name="active"
                  defaultChecked={service.active}
                  className="h-5 w-5 accent-bosque"
                />
                Visible en la web
              </label>
              <Button type="submit" size="sm" className="ml-auto">
                Guardar cambios
              </Button>
              <p role="status" className="w-full text-small font-semibold text-musgo empty:hidden">
                {savedId === service.id ? 'Cambios guardados.' : ''}
              </p>
            </div>
          </form>
        ))}
      </div>
    </>
  )
}