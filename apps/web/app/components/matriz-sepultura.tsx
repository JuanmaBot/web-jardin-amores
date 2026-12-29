import {
  burialPlanPrice,
  burialPlansForPriceTable,
  formatPrice,
  type BurialCatalog,
} from '@jardin-amores/core'

export function MatrizSepultura({ catalog }: { catalog: BurialCatalog }) {
  const tablePlans = burialPlansForPriceTable(catalog.plans)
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
              {tablePlans.map((plan, index) => (
                <th
                  key={plan.id}
                  className={
                    index === tablePlans.length - 1
                      ? 'py-3 font-semibold'
                      : 'py-3 pr-4 font-semibold'
                  }
                >
                  {plan.tableLabel || plan.name}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {catalog.sizes.map((size) => (
              <tr key={size.id} className="border-b border-borde-suave">
                <th className="py-3 pr-4 font-semibold">{size.name}</th>
                <td className="py-3 pr-4">{size.weightLabel}</td>
                {tablePlans.map((plan, index) => (
                  <td
                    key={plan.id}
                    className={
                      index === tablePlans.length - 1
                        ? 'py-3 tabular-nums'
                        : 'py-3 pr-4 tabular-nums'
                    }
                  >
                    {formatPrice(burialPlanPrice(size, plan.id))}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full min-w-[28rem] border-collapse text-left text-small">
          <caption className="mb-4 text-left text-h3 text-bosque">
            Pequeñas mascotas
          </caption>
          <thead>
            <tr className="border-b border-bosque/25">
              <th className="py-3 pr-4 font-semibold">Sepultura</th>
              {catalog.smallPets.bands.map((band, index) => (
                <th
                  key={band.id}
                  className={
                    index === catalog.smallPets.bands.length - 1
                      ? 'py-3 font-semibold'
                      : 'py-3 pr-4 font-semibold'
                  }
                >
                  {band.label}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            <tr className="border-b border-borde-suave">
              <th className="py-3 pr-4 font-semibold">Individual</th>
              {catalog.smallPets.bands.map((band, index) => (
                <td
                  key={band.id}
                  className={
                    index === catalog.smallPets.bands.length - 1
                      ? 'py-3 tabular-nums'
                      : 'py-3 pr-4 tabular-nums'
                  }
                >
                  {formatPrice(catalog.smallPets.individual[band.id] ?? 0)}
                </td>
              ))}
            </tr>
            <tr className="border-b border-borde-suave">
              <th className="py-3 pr-4 font-semibold">
                Colectiva (hasta 5 mascotas)
              </th>
              {catalog.smallPets.bands.map((band, index) => (
                <td
                  key={band.id}
                  className={
                    index === catalog.smallPets.bands.length - 1
                      ? 'py-3 tabular-nums'
                      : 'py-3 pr-4 tabular-nums'
                  }
                >
                  {formatPrice(catalog.smallPets.colectiva[band.id] ?? 0)}
                </td>
              ))}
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
