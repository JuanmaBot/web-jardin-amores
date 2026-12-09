import type { ReactNode } from 'react'
import { cx } from '@jardin-amores/ui'

/** Cabecera de las páginas interiores: título grande y una bajada opcional. */
export function CabeceraPagina({
  title,
  lead,
  children,
  className,
}: {
  title: string
  lead?: ReactNode
  children?: ReactNode
  className?: string
}) {
  return (
    <header className={cx('pagina pb-12 pt-36 lg:pb-16 lg:pt-48', className)}>
      <h1 className="max-w-[16ch] text-display">{title}</h1>
      {lead && (
        <p className="mt-7 max-w-[52ch] text-lead text-tinta-suave">{lead}</p>
      )}
      {children}
    </header>
  )
}
