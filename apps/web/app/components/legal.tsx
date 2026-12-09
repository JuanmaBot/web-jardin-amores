import type { ReactNode } from 'react'

export interface LegalSection {
  title: string
  paragraphs: string[]
}

/** Página de texto legal. El contenido actual es un borrador sin validez. */
export function Legal({
  title,
  sections,
  children,
}: {
  title: string
  sections: LegalSection[]
  children?: ReactNode
}) {
  return (
    <article className="pagina pb-24 pt-36 lg:pb-36 lg:pt-48">
      <h1 className="max-w-[18ch] text-h1">{title}</h1>
      <p className="mt-8 max-w-[62ch] rounded-lg bg-fruto/30 px-5 py-4 text-ui text-tinta">
        Borrador de ejemplo. Este texto tiene que redactarlo o revisarlo un
        profesional antes de publicar el sitio.
      </p>
      <div className="mt-12 flex max-w-[62ch] flex-col gap-10">
        {sections.map((section) => (
          <section key={section.title}>
            <h2 className="text-h3">{section.title}</h2>
            <div className="mt-3 flex flex-col gap-3 text-tinta-suave">
              {section.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </section>
        ))}
        {children}
      </div>
    </article>
  )
}
