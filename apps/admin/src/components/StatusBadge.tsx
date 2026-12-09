import { orderStatusLabels, type OrderStatus } from '@jardin-amores/core'
import { cx } from '@jardin-amores/ui'

const styles: Record<OrderStatus, string> = {
  pendiente_pago: 'bg-fruto/40 text-tinta',
  pagada: 'bg-terracota text-blanco',
  coordinada: 'bg-salvia text-tinta',
  realizada: 'bg-bosque text-papel',
  cancelada: 'border border-borde text-tinta-suave',
}

/** Estado de una orden: el texto dice el estado, el color solo acompaña. */
export function StatusBadge({ status }: { status: OrderStatus }) {
  return (
    <span
      className={cx(
        'inline-flex items-center whitespace-nowrap rounded-full px-3 py-1 text-small font-semibold',
        styles[status],
      )}
    >
      {orderStatusLabels[status]}
    </span>
  )
}
