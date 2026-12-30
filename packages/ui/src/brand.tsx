import type { SVGProps } from 'react'
import { cx } from './cx'

const LEAF = 'M0 0C2.6-4.6 8.2-5 11.5 0 8.2 3.8 3 4.2 0 0Z'

/**
 * Isotipo: una ramita de tala, el árbol nativo que le da nombre a Río Tala.
 * Hojas en el color del texto y dos frutos en ocre.
 */
export function TalaMark({ className, ...props }: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      aria-hidden="true"
      className={className}
      {...props}
    >
      <path
        d="M24 45C22.5 37 26.5 31 23.5 24S25 12 24 6"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      <g fill="currentColor">
        <path d={LEAF} transform="translate(23.4 38) rotate(-150)" />
        <path d={LEAF} transform="translate(24.6 32.5) rotate(-32)" />
        <path d={LEAF} transform="translate(24.2 26) rotate(-152)" />
        <path d={LEAF} transform="translate(23.9 19.5) rotate(-30)" />
        <path d={LEAF} transform="translate(24.4 13.5) rotate(-148)" />
        <path d={LEAF} transform="translate(24 7.5) rotate(-84)" />
      </g>
      <g className="fill-fruto">
        <circle cx="28.6" cy="36.4" r="2" />
        <circle cx="19.6" cy="22" r="2" />
      </g>
    </svg>
  )
}

/** Marca completa: isotipo y nombre en dos líneas. */
export function Wordmark({ className }: { className?: string }) {
  return (
    <span className={cx('inline-flex items-center gap-2.5', className)}>
      <TalaMark className="h-11 w-11 shrink-0" />
      <span className="display flex flex-col whitespace-nowrap leading-none">
        <span className="text-[0.8125rem] tracking-[0.01em] opacity-80">
          El Jardín de
        </span>
        <span className="text-[1.4375rem] tracking-[-0.02em]">mis Ángeles</span>
      </span>
    </span>
  )
}
