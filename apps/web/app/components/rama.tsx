import type { CSSProperties } from 'react'
import { cx } from '@jardin-amores/ui'
import { useEnPantalla } from './revelar'

const HOJA = 'M0 0C9-16 29-18 40 0 29 13 10 15 0 0Z'
const NERVIO = 'M0 0C12-2 26-2 40 0'

/** [x, y, rotación, escala] de cada hoja a lo largo de la rama. */
const HOJAS: Array<[number, number, number, number]> = [
  [52, 300, -128, 0.9],
  [70, 262, -22, 1],
  [92, 226, -140, 1.05],
  [112, 186, -28, 1.1],
  [128, 150, -146, 1],
  [150, 112, -34, 1.05],
  [166, 80, -150, 0.9],
  [186, 50, -40, 0.85],
  [200, 26, -96, 0.8],
]

const FRUTOS: Array<[number, number]> = [
  [96, 262],
  [84, 196],
  [176, 112],
]

/**
 * Rama de tala en línea fina que se dibuja al entrar en pantalla.
 * Decorativa: aporta el gesto botánico de la marca sin competir con el texto.
 */
export function Rama({ className }: { className?: string }) {
  const [ref, visible] = useEnPantalla<SVGSVGElement>()
  return (
    <svg
      ref={ref}
      data-visible={visible}
      viewBox="0 0 240 340"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.25"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={cx('rama', className)}
    >
      <path
        pathLength={1}
        d="M40 332C44 300 62 280 78 252S104 204 118 176 142 128 158 100 190 52 204 18"
      />
      {HOJAS.map(([x, y, rotation, scale], index) => (
        <g
          key={index}
          transform={`translate(${x} ${y}) rotate(${rotation}) scale(${scale})`}
        >
          <path pathLength={1} d={HOJA} style={{ '--i': index + 2 } as CSSProperties} />
          <path
            pathLength={1}
            d={NERVIO}
            strokeWidth="0.8"
            style={{ '--i': index + 4 } as CSSProperties}
          />
        </g>
      ))}
      {FRUTOS.map(([cx_, cy], index) => (
        <circle
          key={index}
          className="fruto"
          pathLength={1}
          cx={cx_}
          cy={cy}
          r="6"
          style={{ '--i': index * 2 + 6 } as CSSProperties}
        />
      ))}
    </svg>
  )
}
