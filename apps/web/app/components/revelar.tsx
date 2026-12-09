import {
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type ReactNode,
} from 'react'
import { cx } from '@jardin-amores/ui'

/** Devuelve true la primera vez que el elemento entra en pantalla. */
export function useEnPantalla<T extends Element>(margin = '0px 0px -12% 0px') {
  const ref = useRef<T>(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const element = ref.current
    if (!element) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true)
          observer.disconnect()
        }
      },
      { rootMargin: margin },
    )
    observer.observe(element)
    return () => observer.disconnect()
  }, [margin])

  return [ref, visible] as const
}

/**
 * Revela su contenido una vez al entrar en pantalla.
 * Usarlo con moderación: solo en los momentos que merecen atención.
 */
export function Revelar({
  children,
  className,
  orden = 0,
}: {
  children: ReactNode
  className?: string
  orden?: number
}) {
  const [ref, visible] = useEnPantalla<HTMLDivElement>()
  return (
    <div
      ref={ref}
      data-visible={visible}
      className={cx('revelar', className)}
      style={{ '--i': orden } as CSSProperties}
    >
      {children}
    </div>
  )
}
