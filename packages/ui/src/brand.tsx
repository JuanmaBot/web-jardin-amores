import logo from './assets/logo.png'
import logoClaro from './assets/logo-claro.png'
import logoHorizontal from './assets/logo-horizontal.png'
import logoHorizontalClaro from './assets/logo-horizontal-claro.png'
import logoPrimario from './assets/logo-primario.png'
import logoPrimarioClaro from './assets/logo-primario-claro.png'
import { cx } from './cx'

type Tone = 'color' | 'claro'

export function BrandMark({
  className,
  tone = 'color',
}: {
  className?: string
  tone?: Tone
}) {
  return (
    <img
      src={tone === 'claro' ? logoClaro : logo}
      alt=""
      width={1278}
      height={757}
      decoding="async"
      className={cx('object-contain', className)}
    />
  )
}

/** Lockup horizontal: isotipo y nombre, para encabezados. */
export function Wordmark({
  className,
  tone = 'color',
}: {
  className?: string
  tone?: Tone
}) {
  return (
    <img
      src={tone === 'claro' ? logoHorizontalClaro : logoHorizontal}
      alt="Jardín de Ángeles"
      width={1100}
      height={279}
      decoding="async"
      className={cx('h-12 w-auto object-contain sm:h-14', className)}
    />
  )
}

/** Logo principal apilado, con el nombre y la bajada. */
export function BrandLockup({
  className,
  tone = 'color',
}: {
  className?: string
  tone?: Tone
}) {
  return (
    <img
      src={tone === 'claro' ? logoPrimarioClaro : logoPrimario}
      alt="Jardín de Ángeles, cementerio de mascotas"
      width={800}
      height={625}
      decoding="async"
      className={cx('object-contain', className)}
    />
  )
}
