import type { Faq } from '@jardin-amores/core'
import { IconoMas } from './iconos'

export function Preguntas({ items }: { items: Faq[] }) {
  return (
    <div className="border-t border-borde-suave">
      {items.map((faq) => (
        <details key={faq.id} className="faq group border-b border-borde-suave">
          <summary className="flex min-h-16 cursor-pointer list-none items-center justify-between gap-6 py-5">
            <h3 className="text-h3">{faq.question}</h3>
            <span className="mas flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-borde text-bosque">
              <IconoMas />
            </span>
          </summary>
          <p className="max-w-[62ch] pb-7 text-tinta-suave">{faq.answer}</p>
        </details>
      ))}
    </div>
  )
}
