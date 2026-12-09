import { Outlet } from 'react-router'
import { Encabezado } from '~/components/encabezado'
import { Pie } from '~/components/pie'

export default function SiteLayout() {
  return (
    <>
      <Encabezado />
      <main id="contenido">
        <Outlet />
      </main>
      <Pie />
    </>
  )
}
