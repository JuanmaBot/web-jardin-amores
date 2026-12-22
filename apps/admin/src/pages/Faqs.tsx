import { useEffect, useState, type FormEvent } from 'react'
import { slugify, type Faq } from '@jardin-amores/core'
import { Button, TextAreaField, TextField } from '@jardin-amores/ui'
import { useRepoOutlet } from '../data/context'

async function refreshList(
  repos: ReturnType<typeof useRepoOutlet>['repos'],
  setList: (faqs: Faq[]) => void,
) {
  setList(await repos.faqs.list({ includeUnpublished: true }))
}

export function Faqs() {
  const { repos, reload } = useRepoOutlet()
  const [list, setList] = useState<Faq[]>([])
  const [savedId, setSavedId] = useState<string | null>(null)
  const [adding, setAdding] = useState(false)

  useEffect(() => {
    void refreshList(repos, setList)
  }, [repos])

  async function saveExisting(id: string, event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = new FormData(event.currentTarget)
    await repos.faqs.save({
      id,
      question: String(form.get('question')).trim(),
      answer: String(form.get('answer')).trim(),
      sortOrder: Number(form.get('sortOrder')),
      published: form.get('published') === 'on',
    })
    setSavedId(id)
    await refreshList(repos, setList)
    reload()
  }

  async function createNew(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = new FormData(event.currentTarget)
    const question = String(form.get('question')).trim()
    const manualId = String(form.get('id')).trim()
    const id = manualId || slugify(question) || 'pregunta'
    await repos.faqs.save({
      id,
      question,
      answer: String(form.get('answer')).trim(),
      sortOrder: list.length + 1,
      published: form.get('published') === 'on',
    })
    setAdding(false)
    await refreshList(repos, setList)
    reload()
  }

  async function remove(id: string) {
    if (!confirm('¿Eliminar esta pregunta? No se puede deshacer.')) return
    await repos.faqs.remove(id)
    await refreshList(repos, setList)
    reload()
  }

  async function move(id: string, direction: -1 | 1) {
    const index = list.findIndex((faq) => faq.id === id)
    const target = index + direction
    if (index < 0 || target < 0 || target >= list.length) return
    const next = [...list]
    ;[next[index], next[target]] = [next[target], next[index]]
    await repos.faqs.reorder(next.map((faq) => faq.id))
    await refreshList(repos, setList)
    reload()
  }

  return (
    <>
      <h1 className="text-h2">Preguntas frecuentes</h1>
      <p className="mt-2 max-w-[60ch] text-tinta-suave">
        Lo que editás acá aparece en la página de preguntas y en el bloque de la
        portada. El orden es el que ves abajo.
      </p>

      <div className="mt-8 flex flex-col gap-6">
        {list.map((faq, index) => (
          <form
            key={faq.id}
            onSubmit={(event) => void saveExisting(faq.id, event)}
            className="rounded-xl border border-borde-suave bg-blanco p-6"
          >
            <div className="mb-5 flex flex-wrap items-center gap-2">
              <span className="text-small font-semibold text-tinta-suave">
                #{index + 1}
              </span>
              <div className="ml-auto flex gap-2">
                <Button
                  type="button"
                  size="sm"
                  variant="secondary"
                  disabled={index === 0}
                  onClick={() => void move(faq.id, -1)}
                >
                  Subir
                </Button>
                <Button
                  type="button"
                  size="sm"
                  variant="secondary"
                  disabled={index === list.length - 1}
                  onClick={() => void move(faq.id, 1)}
                >
                  Bajar
                </Button>
                <Button
                  type="button"
                  size="sm"
                  variant="secondary"
                  onClick={() => void remove(faq.id)}
                >
                  Eliminar
                </Button>
              </div>
            </div>
            <TextField
              label="Pregunta"
              name="question"
              defaultValue={faq.question}
              required
            />
            <TextAreaField
              label="Respuesta"
              name="answer"
              rows={4}
              defaultValue={faq.answer}
              required
              className="mt-5"
            />
            <input type="hidden" name="sortOrder" value={faq.sortOrder} />
            <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-3">
              <label className="flex min-h-11 items-center gap-3">
                <input
                  type="checkbox"
                  name="published"
                  defaultChecked={faq.published}
                  className="h-5 w-5 accent-bosque"
                />
                Visible en la web
              </label>
              <Button type="submit" size="sm" className="ml-auto">
                Guardar cambios
              </Button>
              <p
                role="status"
                className="w-full text-small font-semibold text-musgo empty:hidden"
              >
                {savedId === faq.id ? 'Cambios guardados.' : ''}
              </p>
            </div>
          </form>
        ))}
      </div>

      <div className="mt-10">
        {adding ? (
          <form
            onSubmit={(event) => void createNew(event)}
            className="rounded-xl border border-dashed border-borde-suave bg-papel/50 p-6"
          >
            <h2 className="text-h3">Nueva pregunta</h2>
            <TextField
              label="Identificador (opcional)"
              name="id"
              hint="Solo letras, números y guiones. Si lo dejás vacío, se genera desde la pregunta."
              className="mt-5"
            />
            <TextField label="Pregunta" name="question" required className="mt-5" />
            <TextAreaField
              label="Respuesta"
              name="answer"
              rows={4}
              required
              className="mt-5"
            />
            <label className="mt-5 flex min-h-11 items-center gap-3">
              <input
                type="checkbox"
                name="published"
                defaultChecked
                className="h-5 w-5 accent-bosque"
              />
              Visible en la web
            </label>
            <div className="mt-5 flex flex-wrap gap-3">
              <Button type="submit" size="sm">
                Agregar pregunta
              </Button>
              <Button
                type="button"
                size="sm"
                variant="secondary"
                onClick={() => setAdding(false)}
              >
                Cancelar
              </Button>
            </div>
          </form>
        ) : (
          <Button type="button" size="sm" onClick={() => setAdding(true)}>
            Agregar pregunta
          </Button>
        )}
      </div>
    </>
  )
}