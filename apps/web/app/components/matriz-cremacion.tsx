import { formatPrice, type CremationCatalog } from '@jardin-amores/core'

export function MatrizCremacion({ catalog }: { catalog: CremationCatalog }) {
  const bands = [...catalog.weightBands].sort((a, b) => a.maxKg - b.maxKg)
  return (
    <div className="overflow-x-auto">
      <table className="w-full border-collapse text-left text-small">
        <caption className="mb-4 text-left text-h3 text-bosque">
          Precios según modalidad y peso
        </caption>
        <thead>
          <tr className="border-b border-bosque/25">
            <th className="py-3 pr-4 font-semibold">Modalidad</th>
            {bands.map((band, index) => (
              <th
                key={band.id}
                className={
                  index === bands.length - 1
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
          {catalog.modalities.map((modality) => (
            <tr key={modality.id} className="border-b border-borde-suave">
              <th className="py-3 pr-4 font-semibold">
                <span className="block">{modality.name}</span>
                <span className="mt-1 block font-normal text-tinta-suave">
                  {modality.characteristics}
                </span>
              </th>
              {bands.map((band, index) => (
                <td
                  key={band.id}
                  className={
                    index === bands.length - 1
                      ? 'py-3 tabular-nums'
                      : 'py-3 pr-4 tabular-nums'
                  }
                >
                  {formatPrice(modality.prices[band.id] ?? 0)}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
      <p className="mt-3 max-w-[62ch] text-small text-tinta-suave">
        El traslado no está incluido: se cotiza aparte según la zona y te lo
        confirmamos antes.
      </p>
    </div>
  )
}
