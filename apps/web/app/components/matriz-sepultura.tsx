import { formatPrice, type BurialCatalog } from '@jardin-amores/core'

export function MatrizSepultura({ catalog }: { catalog: BurialCatalog }) {
  return (
    <div className="flex flex-col gap-12">
      <div className="overflow-x-auto">
        <table className="w-full min-w-[40rem] border-collapse text-left text-small">
          <caption className="mb-4 text-left text-h3 text-bosque">
            Precios según tamaño y peso
          </caption>
          <thead>
            <tr className="border-b border-bosque/25">
              <th className="py-3 pr-4 font-semibold">Tamaño</th>
              <th className="py-3 pr-4 font-semibold">Peso</th>
              <th className="py-3 pr-4 font-semibold">PI premium</th>
              <th className="py-3 pr-4 font-semibold">PI estándar</th>
              <th className="py-3 pr-4 font-semibold">PI económica</th>
              <th className="py-3 font-semibold">P. compartida</th>
            </tr>
          </thead>
          <tbody>
            {catalog.sizes.map((size) => (
              <tr key={size.id} className="border-b border-borde-suave">
                <th className="py-3 pr-4 font-semibold">{size.name}</th>
                <td className="py-3 pr-4">{size.weightLabel}</td>
                <td className="py-3 pr-4 tabular-nums">{formatPrice(size.premium)}</td>
                <td className="py-3 pr-4 tabular-nums">{formatPrice(size.standard)}</td>
                <td className="py-3 pr-4 tabular-nums">{formatPrice(size.economic)}</td>
                <td className="py-3 tabular-nums">{formatPrice(size.shared)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full min-w-[28rem] border-collapse text-left text-small">
          <caption className="mb-4 text-left text-h3 text-bosque">
            Pequeñas mascotas (hasta 3 kilos)
          </caption>
          <thead>
            <tr className="border-b border-bosque/25">
              <th className="py-3 pr-4 font-semibold">Sepultura</th>
              <th className="py-3 pr-4 font-semibold">Hasta 1 kilo</th>
              <th className="py-3 pr-4 font-semibold">Hasta 2 kilos</th>
              <th className="py-3 font-semibold">Hasta 3 kilos</th>
            </tr>
          </thead>
          <tbody>
            <tr className="border-b border-borde-suave">
              <th className="py-3 pr-4 font-semibold">Individual</th>
              <td className="py-3 pr-4 tabular-nums">
                {formatPrice(catalog.smallPets.individual['hasta-1'])}
              </td>
              <td className="py-3 pr-4 tabular-nums">
                {formatPrice(catalog.smallPets.individual['hasta-2'])}
              </td>
              <td className="py-3 tabular-nums">
                {formatPrice(catalog.smallPets.individual['hasta-3'])}
              </td>
            </tr>
            <tr className="border-b border-borde-suave">
              <th className="py-3 pr-4 font-semibold">
                Colectiva (hasta 5 mascotas)
              </th>
              <td className="py-3 pr-4 tabular-nums">
                {formatPrice(catalog.smallPets.colectiva['hasta-1'])}
              </td>
              <td className="py-3 pr-4 tabular-nums">
                {formatPrice(catalog.smallPets.colectiva['hasta-2'])}
              </td>
              <td className="py-3 tabular-nums">
                {formatPrice(catalog.smallPets.colectiva['hasta-3'])}
              </td>
            </tr>
          </tbody>
        </table>
        <p className="mt-3 max-w-[62ch] text-small text-tinta-suave">
          {catalog.smallPets.note}
        </p>
      </div>
    </div>
  )
}
