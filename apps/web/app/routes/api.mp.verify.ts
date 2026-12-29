import { data } from 'react-router'
import { verifyOrderPayment } from '~/mp-verify.server'
import type { Route } from './+types/api.mp.verify'

export async function loader({ request }: Route.LoaderArgs) {
  const url = new URL(request.url)
  const orderId = url.searchParams.get('orden')?.trim() ?? ''
  const paymentId =
    url.searchParams.get('payment_id')?.trim() ||
    url.searchParams.get('collection_id')?.trim() ||
    ''

  if (!orderId) {
    return data({ error: 'Falta la orden.' }, { status: 400 })
  }

  const result = await verifyOrderPayment(orderId, paymentId || undefined)
  if (!result.order) {
    return data({ error: 'No encontramos esa orden.' }, { status: 404 })
  }
  return data(result)
}
