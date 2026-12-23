import {
  lowestCatalogPrice,
  type BurialCatalog,
  type CremationCatalog,
  type PlansCatalog,
  type Service,
  type ServiceCatalog,
} from '@jardin-amores/core'
import { TextField } from '@jardin-amores/ui'

function money(value: string) {
  return Number(value.replace(/\D/g, '')) || 0
}

export function CatalogEditor({
  catalog,
  onChange,
}: {
  catalog: ServiceCatalog
  onChange: (catalog: ServiceCatalog) => void
}) {
  if (catalog.kind === 'cremation') {
    return <CremationEditor catalog={catalog} onChange={onChange} />
  }
  if (catalog.kind === 'burial') {
    return <BurialEditor catalog={catalog} onChange={onChange} />
  }
  if (catalog.kind === 'plans') {
    return <PlansEditor catalog={catalog} onChange={onChange} />
  }
  if (catalog.kind === 'composting') {
    return (
      <p className="text-tinta-suave">
        El compostaje está marcado como próximamente y no tiene precio de venta.
      </p>
    )
  }
  return null
}

function CremationEditor({
  catalog,
  onChange,
}: {
  catalog: CremationCatalog
  onChange: (catalog: ServiceCatalog) => void
}) {
  return (
    <div className="flex flex-col gap-5">
      <h2 className="text-h3">Precios de cremación</h2>
      {catalog.modalities.map((modality) => (
        <div key={modality.id} className="grid gap-4 sm:grid-cols-2">
          <TextField
            label={`${modality.name} · hasta 24 kg`}
            inputMode="numeric"
            value={String(modality.prices['hasta-24'])}
            onChange={(event) =>
              onChange({
                ...catalog,
                modalities: catalog.modalities.map((item) =>
                  item.id === modality.id
                    ? {
                        ...item,
                        prices: {
                          ...item.prices,
                          'hasta-24': money(event.target.value),
                        },
                      }
                    : item,
                ),
              })
            }
          />
          <TextField
            label={`${modality.name} · hasta 50 kg`}
            inputMode="numeric"
            value={String(modality.prices['hasta-50'])}
            onChange={(event) =>
              onChange({
                ...catalog,
                modalities: catalog.modalities.map((item) =>
                  item.id === modality.id
                    ? {
                        ...item,
                        prices: {
                          ...item.prices,
                          'hasta-50': money(event.target.value),
                        },
                      }
                    : item,
                ),
              })
            }
          />
        </div>
      ))}
    </div>
  )
}

function BurialEditor({
  catalog,
  onChange,
}: {
  catalog: BurialCatalog
  onChange: (catalog: ServiceCatalog) => void
}) {
  return (
    <div className="flex flex-col gap-6">
      <h2 className="text-h3">Matriz de sepultura</h2>
      {catalog.sizes.map((size) => (
        <div key={size.id} className="rounded-xl border border-borde-suave p-4">
          <p className="font-semibold">
            {size.name} · {size.weightLabel}
          </p>
          <div className="mt-3 grid gap-3 sm:grid-cols-2">
            {(
              [
                ['premium', 'PI premium'],
                ['standard', 'PI estándar'],
                ['economic', 'PI económica'],
                ['shared', 'P. compartida'],
              ] as const
            ).map(([key, label]) => (
              <TextField
                key={key}
                label={label}
                inputMode="numeric"
                value={String(size[key])}
                onChange={(event) =>
                  onChange({
                    ...catalog,
                    sizes: catalog.sizes.map((row) =>
                      row.id === size.id
                        ? { ...row, [key]: money(event.target.value) }
                        : row,
                    ),
                  })
                }
              />
            ))}
          </div>
        </div>
      ))}
      <h3 className="text-h3">Pequeñas mascotas</h3>
      {(['individual', 'colectiva'] as const).map((kind) => (
        <div key={kind} className="grid gap-3 sm:grid-cols-3">
          {(['hasta-1', 'hasta-2', 'hasta-3'] as const).map((band) => (
            <TextField
              key={band}
              label={`${kind === 'individual' ? 'Individual' : 'Colectiva'} · ${band.replace('hasta-', 'hasta ')} kg`}
              inputMode="numeric"
              value={String(catalog.smallPets[kind][band])}
              onChange={(event) =>
                onChange({
                  ...catalog,
                  smallPets: {
                    ...catalog.smallPets,
                    [kind]: {
                      ...catalog.smallPets[kind],
                      [band]: money(event.target.value),
                    },
                  },
                })
              }
            />
          ))}
        </div>
      ))}
    </div>
  )
}

function PlansEditor({
  catalog,
  onChange,
}: {
  catalog: PlansCatalog
  onChange: (catalog: ServiceCatalog) => void
}) {
  return (
    <div className="grid gap-4 sm:grid-cols-2">
      <TextField
        label="Plan Individual (pago anual)"
        inputMode="numeric"
        value={String(catalog.individual.price)}
        onChange={(event) =>
          onChange({
            ...catalog,
            individual: {
              ...catalog.individual,
              price: money(event.target.value),
            },
          })
        }
      />
      <TextField
        label="Plan Familiar (un solo pago)"
        inputMode="numeric"
        value={String(catalog.family.price)}
        onChange={(event) =>
          onChange({
            ...catalog,
            family: { ...catalog.family, price: money(event.target.value) },
          })
        }
      />
    </div>
  )
}

export function priceFromCatalog(service: Pick<Service, 'catalog' | 'price'>) {
  return lowestCatalogPrice(service.catalog, service.price)
}
