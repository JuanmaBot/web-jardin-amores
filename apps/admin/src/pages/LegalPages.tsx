import { useEffect, useState, type FormEvent } from 'react'
import {
  LEGAL_EMAIL_PLACEHOLDER,
  LEGAL_PAGE_LABELS,
  paragraphsToText,
  textToParagraphs,
  validateLegalPage,
  type LegalPage,
  type LegalPageId,
} from '@jardin-amores/core'
import { Button, TextAreaField, TextField } from '@jardin-amores/ui'
import { useRepoOutlet } from '../data/context'

type SectionDraft = {
  key: string
  title: string
  body: string
}

type PageDraft = {
  id: LegalPageId
  title: string
  notice: string
  sections: SectionDraft[]
}

function newSectionKey() {
  return `sec-${Date.now().toString(36)}${Math.random().toString(36).slice(2, 6)}`
}

function draftFromPage(page: LegalPage): PageDraft {
  return {
    id: page.id,
    title: page.title,
    notice: page.notice,
    sections: page.sections.map((section, index) => ({
      key: `${page.id}-${index}-${section.title}`,
      title: section.title,
      body: paragraphsToText(section.paragraphs),
    })),
  }
}

function pageFromDraft(draft: PageDraft): LegalPage | { error: string } {
  return validateLegalPage({
    id: draft.id,
    title: draft.title,
    notice: draft.notice,
    sections: draft.sections.map((section) => ({
      title: section.title,
      paragraphs: textToParagraphs(section.body),
    })),
  })
}

export function LegalPages() {
  const { repos, reload } = useRepoOutlet()
  const [drafts, setDrafts] = useState<PageDraft[]>([])
  const [error, setError] = useState<string | null>(null)
  const [savedId, setSavedId] = useState<LegalPageId | null>(null)

  useEffect(() => {
    void repos.legalPages.list().then((pages) => {
      setDrafts(pages.map(draftFromPage))
    })
  }, [repos])

  function updateDraft(id: LegalPageId, patch: Partial<PageDraft>) {
    setDrafts((current) =>
      current.map((draft) => (draft.id === id ? { ...draft, ...patch } : draft)),
    )
    setSavedId(null)
  }

  function updateSection(
    id: LegalPageId,
    key: string,
    patch: Partial<SectionDraft>,
  ) {
    setDrafts((current) =>
      current.map((draft) =>
        draft.id === id
          ? {
              ...draft,
              sections: draft.sections.map((section) =>
                section.key === key ? { ...section, ...patch } : section,
              ),
            }
          : draft,
      ),
    )
    setSavedId(null)
  }

  function moveSection(id: LegalPageId, key: string, direction: -1 | 1) {
    setDrafts((current) =>
      current.map((draft) => {
        if (draft.id !== id) return draft
        const index = draft.sections.findIndex((section) => section.key === key)
        const target = index + direction
        if (index < 0 || target < 0 || target >= draft.sections.length) {
          return draft
        }
        const sections = [...draft.sections]
        ;[sections[index], sections[target]] = [sections[target], sections[index]]
        return { ...draft, sections }
      }),
    )
    setSavedId(null)
  }

  async function save(id: LegalPageId, event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setError(null)
    setSavedId(null)
    const draft = drafts.find((item) => item.id === id)
    if (!draft) return
    const result = pageFromDraft(draft)
    if ('error' in result) {
      setError(result.error)
      return
    }
    try {
      await repos.legalPages.save(result)
    } catch (cause) {
      setError(
        cause instanceof Error
          ? cause.message
          : 'No se pudieron guardar los textos legales.',
      )
      return
    }
    const saved = await repos.legalPages.get(id)
    setDrafts((current) =>
      current.map((item) => (item.id === id ? draftFromPage(saved) : item)),
    )
    setSavedId(id)
    reload()
  }

  return (
    <>
      <h1 className="text-h2">Textos legales</h1>
      <p className="mt-2 max-w-[60ch] text-tinta-suave">
        Lo que guardás acá aparece en las páginas públicas de términos y de
        privacidad. Separá los párrafos con una línea en blanco. Si escribís{' '}
        <code className="rounded bg-papel-hondo px-1.5 py-0.5 text-small">
          {LEGAL_EMAIL_PLACEHOLDER}
        </code>
        , la web muestra el email de Configuración.
      </p>

      {error && (
        <p className="mt-6 rounded-lg bg-fruto/40 px-4 py-3 text-small" role="alert">
          {error}
        </p>
      )}

      <div className="mt-8 flex flex-col gap-10">
        {drafts.map((draft) => (
          <form
            key={draft.id}
            onSubmit={(event) => void save(draft.id, event)}
            className="rounded-xl border border-borde-suave bg-blanco p-6"
          >
            <h2 className="text-h3">{LEGAL_PAGE_LABELS[draft.id]}</h2>
            <p className="mt-2 text-small text-tinta-suave">
              {draft.id === 'terminos'
                ? 'Se publica en /terminos.'
                : 'Se publica en /privacidad. El aviso de la web enlaza a esta página.'}
            </p>

            <TextField
              label="Título"
              name={`${draft.id}-title`}
              value={draft.title}
              onChange={(event) =>
                updateDraft(draft.id, { title: event.target.value })
              }
              className="mt-5"
              required
            />
            <TextAreaField
              label="Aviso"
              name={`${draft.id}-notice`}
              rows={3}
              optional
              hint="Aparece arriba del texto. Dejalo vacío si no hace falta."
              value={draft.notice}
              onChange={(event) =>
                updateDraft(draft.id, { notice: event.target.value })
              }
              className="mt-5"
            />

            <div className="mt-8 flex flex-col gap-6">
              {draft.sections.map((section, index) => (
                <fieldset
                  key={section.key}
                  className="rounded-lg border border-borde-suave p-4"
                >
                  <legend className="px-1 text-small font-semibold text-tinta-suave">
                    Sección {index + 1}
                  </legend>
                  <div className="mb-4 flex flex-wrap gap-2">
                    <Button
                      type="button"
                      size="sm"
                      variant="secondary"
                      disabled={index === 0}
                      onClick={() => moveSection(draft.id, section.key, -1)}
                    >
                      Subir
                    </Button>
                    <Button
                      type="button"
                      size="sm"
                      variant="secondary"
                      disabled={index === draft.sections.length - 1}
                      onClick={() => moveSection(draft.id, section.key, 1)}
                    >
                      Bajar
                    </Button>
                    <Button
                      type="button"
                      size="sm"
                      variant="secondary"
                      disabled={draft.sections.length === 1}
                      onClick={() =>
                        updateDraft(draft.id, {
                          sections: draft.sections.filter(
                            (item) => item.key !== section.key,
                          ),
                        })
                      }
                    >
                      Quitar sección
                    </Button>
                  </div>
                  <TextField
                    label="Título de la sección"
                    name={`${draft.id}-${section.key}-title`}
                    value={section.title}
                    onChange={(event) =>
                      updateSection(draft.id, section.key, {
                        title: event.target.value,
                      })
                    }
                    required
                  />
                  <TextAreaField
                    label="Texto"
                    name={`${draft.id}-${section.key}-body`}
                    rows={6}
                    hint="Cada párrafo separado por una línea en blanco."
                    value={section.body}
                    onChange={(event) =>
                      updateSection(draft.id, section.key, {
                        body: event.target.value,
                      })
                    }
                    className="mt-5"
                    required
                  />
                </fieldset>
              ))}
            </div>

            <Button
              type="button"
              size="sm"
              variant="secondary"
              className="mt-5"
              onClick={() =>
                updateDraft(draft.id, {
                  sections: [
                    ...draft.sections,
                    { key: newSectionKey(), title: '', body: '' },
                  ],
                })
              }
            >
              Agregar sección
            </Button>

            <div className="mt-6 flex flex-wrap items-center gap-4">
              <Button type="submit" size="sm">
                Guardar {LEGAL_PAGE_LABELS[draft.id].toLowerCase()}
              </Button>
              <p role="status" className="text-small font-semibold text-musgo">
                {savedId === draft.id ? 'Cambios guardados.' : ''}
              </p>
            </div>
          </form>
        ))}
      </div>
    </>
  )
}
