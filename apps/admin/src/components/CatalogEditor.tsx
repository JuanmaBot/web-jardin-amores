import {
  lowestCatalogPrice,
  type BurialCatalog,
  type CremationCatalog,
  type PlansCatalog,
  type Service,
  type ServiceCatalog,
} from '@jardin-amores/core'
import { Button, TextAreaField, TextField } from '@jardin-amores/ui'

function money(value: string) {
  return Number(value.replace(/\D/g, '')) || 0
}

function kg(value: string) {
  const normalized = value.trim().replace(',', '.')
  const parsed = Number(normalized)
  return Number.isFinite(parsed) ? parsed : 0
}

function newId(prefix: string) {
  return `${prefix}-${Date.now().toString(36)}`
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
  function updateBand(
    id: string,
    patch: Partial<CremationCatalog['weightBands'][number]>,
  ) {
    onChange({
      ...catalog,
      weightBands: catalog.weightBands.map((band) =>
        band.id === id ? { ...band, ...patch } : band,
      ),
    })
  }

  function addBand() {
    const id = newId('tramo')
    const last = catalog.weightBands[catalog.weightBands.length - 1]
    const maxKg = (last?.maxKg ?? 0) + 10
    onChange({
      ...catalog,
      weightBands: [
        ...catalog.weightBands,
        { id, label: `Hasta ${maxKg} kg`, maxKg },
      ],
      modalities: catalog.modalities.map((modality) => ({
        ...modality,
        prices: { ...modality.prices, [id]: 0 },
      })),
    })
  }

  function removeBand(id: string) {
    if (catalog.weightBands.length <= 1) return
    onChange({
      ...catalog,
      weightBands: catalog.weightBands.filter((band) => band.id !== id),
      modalities: catalog.modalities.map((modality) => {
        const prices = { ...modality.prices }
        delete prices[id]
        return { ...modality, prices }
      }),
    })
  }

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h2 className="text-h3">Tramos de peso</h2>
        <p className="mt-2 text-small text-tinta-suave">
          Cada tramo cubre hasta el peso indicado. Podés agregar tramos si
          necesitan cobrar distinto.
        </p>
      </div>
      {catalog.weightBands.map((band) => (
        <div
          key={band.id}
          className="grid gap-3 rounded-xl border border-borde-suave p-4 sm:grid-cols-[1fr_8rem_auto]"
        >
          <TextField
            label="Nombre del tramo"
            value={band.label}
            onChange={(event) => updateBand(band.id, { label: event.target.value })}
          />
          <TextField
            label="Hasta (kg)"
            inputMode="decimal"
            value={String(band.maxKg)}
            onChange={(event) => updateBand(band.id, { maxKg: kg(event.target.value) })}
          />
          <Button
            type="button"
            variant="quiet"
            className="self-end text-error"
            disabled={catalog.weightBands.length <= 1}
            onClick={() => removeBand(band.id)}
          >
            Quitar
          </Button>
        </div>
      ))}
      <Button type="button" variant="secondary" className="w-fit" onClick={addBand}>
        Agregar tramo
      </Button>

      <h2 className="text-h3">Precios de cremación</h2>
      {catalog.modalities.map((modality) => (
        <div key={modality.id} className="flex flex-col gap-3">
          <p className="font-semibold">{modality.name}</p>
          <TextAreaField
            label="Qué incluye (una línea por ítem)"
            rows={4}
            value={modality.includes.join('\n')}
            onChange={(event) =>
              onChange({
                ...catalog,
                modalities: catalog.modalities.map((item) =>
                  item.id === modality.id
                    ? {
                        ...item,
                        includes: event.target.value
                          .split('\n')
                          .map((line) => line.trim())
                          .filter(Boolean),
                      }
                    : item,
                ),
              })
            }
          />
          <div className="grid gap-3 sm:grid-cols-2">
            {catalog.weightBands.map((band) => (
              <TextField
                key={band.id}
                label={`${modality.name} · ${band.label}`}
                inputMode="numeric"
                value={String(modality.prices[band.id] ?? 0)}
                onChange={(event) =>
                  onChange({
                    ...catalog,
                    modalities: catalog.modalities.map((item) =>
                      item.id === modality.id
                        ? {
                            ...item,
                            prices: {
                              ...item.prices,
                              [band.id]: money(event.target.value),
                            },
                          }
                        : item,
                    ),
                  })
                }
              />
            ))}
          </div>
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
  function updateSize(
    id: string,
    patch: Partial<BurialCatalog['sizes'][number]>,
  ) {
    onChange({
      ...catalog,
      sizes: catalog.sizes.map((row) => (row.id === id ? { ...row, ...patch } : row)),
    })
  }

  function addSize() {
    const last = catalog.sizes[catalog.sizes.length - 1]
    const minKg = (last?.maxKg ?? 0) + 1
    const maxKg = minKg + 9
    const prices: Record<string, number> = {}
    for (const plan of catalog.plans) prices[plan.id] = 0
    onChange({
      ...catalog,
      sizes: [
        ...catalog.sizes,
        {
          id: newId('tamano'),
          name: 'Nuevo tamaño',
          weightLabel: `${minKg} a ${maxKg} kilos`,
          minKg,
          maxKg,
          prices,
        },
      ],
    })
  }

  function updatePlan(
    id: string,
    patch: Partial<BurialCatalog['plans'][number]>,
  ) {
    onChange({
      ...catalog,
      plans: catalog.plans.map((plan) =>
        plan.id === id ? { ...plan, ...patch } : plan,
      ),
    })
  }

  function addPlan() {
    const id = newId('plan')
    const letter = String.fromCharCode(65 + catalog.plans.length)
    onChange({
      ...catalog,
      plans: [
        ...catalog.plans,
        {
          id,
          name: `Plan ${letter}`,
          tableLabel: `Plan ${letter}`,
          includes: [''],
        },
      ],
      sizes: catalog.sizes.map((size) => ({
        ...size,
        prices: { ...(size.prices ?? {}), [id]: 0 },
      })),
    })
  }

  function removePlan(id: string) {
    if (catalog.plans.length <= 1) return
    onChange({
      ...catalog,
      plans: catalog.plans.filter((plan) => plan.id !== id),
      sizes: catalog.sizes.map((size) => {
        const prices = { ...(size.prices ?? {}) }
        delete prices[id]
        return { ...size, prices }
      }),
    })
  }

  function updateSmallBand(
    id: string,
    patch: Partial<BurialCatalog['smallPets']['bands'][number]>,
  ) {
    onChange({
      ...catalog,
      smallPets: {
        ...catalog.smallPets,
        bands: catalog.smallPets.bands.map((band) =>
          band.id === id ? { ...band, ...patch } : band,
        ),
      },
    })
  }

  function addSmallBand() {
    const id = newId('chica')
    const last = catalog.smallPets.bands[catalog.smallPets.bands.length - 1]
    const maxKg = (last?.maxKg ?? 0) + 1
    onChange({
      ...catalog,
      smallPets: {
        ...catalog.smallPets,
        bands: [
          ...catalog.smallPets.bands,
          { id, label: `Hasta ${maxKg} kg`, maxKg },
        ],
        individual: { ...catalog.smallPets.individual, [id]: 0 },
        colectiva: { ...catalog.smallPets.colectiva, [id]: 0 },
      },
    })
  }

  function removeSmallBand(id: string) {
    if (catalog.smallPets.bands.length <= 1) return
    const individual = { ...catalog.smallPets.individual }
    const colectiva = { ...catalog.smallPets.colectiva }
    delete individual[id]
    delete colectiva[id]
    onChange({
      ...catalog,
      smallPets: {
        ...catalog.smallPets,
        bands: catalog.smallPets.bands.filter((band) => band.id !== id),
        individual,
        colectiva,
      },
    })
  }

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h2 className="text-h3">Planes de sepultura</h2>
        <p className="mt-2 text-small text-tinta-suave">
          Cada plan aparece en la ficha del servicio con su lista de lo que
          incluye. Si agregás un plan, cargá también su precio en cada tamaño.
        </p>
      </div>
      {catalog.plans.map((plan) => (
        <div key={plan.id} className="rounded-xl border border-borde-suave p-4">
          <div className="grid gap-3 sm:grid-cols-2">
            <TextField
              label="Nombre del plan"
              value={plan.name}
              onChange={(event) => updatePlan(plan.id, { name: event.target.value })}
            />
            <TextField
              label="Nombre corto en la tabla"
              value={plan.tableLabel}
              onChange={(event) =>
                updatePlan(plan.id, { tableLabel: event.target.value })
              }
            />
          </div>
          <div className="mt-3">
            <TextAreaField
              label="Qué incluye"
              hint="Un ítem por línea. Se muestra como lista debajo del plan."
              rows={6}
              value={plan.includes.join('\n')}
              onChange={(event) =>
                updatePlan(plan.id, { includes: event.target.value.split('\n') })
              }
            />
          </div>
          <Button
            type="button"
            variant="quiet"
            className="mt-3 text-error"
            disabled={catalog.plans.length <= 1}
            onClick={() => removePlan(plan.id)}
          >
            Quitar plan
          </Button>
        </div>
      ))}
      <Button type="button" variant="secondary" className="w-fit" onClick={addPlan}>
        Agregar plan
      </Button>

      <div>
        <h2 className="text-h3">Tamaños y pesos</h2>
        <p className="mt-2 text-small text-tinta-suave">
          Cada fila es un tramo de la tabla de sepultura. El peso mínimo y el
          máximo definen qué mascotas entran en ese precio.
        </p>
      </div>
      {catalog.sizes.map((size) => (
        <div key={size.id} className="rounded-xl border border-borde-suave p-4">
          <div className="grid gap-3 sm:grid-cols-2">
            <TextField
              label="Nombre"
              value={size.name}
              onChange={(event) => updateSize(size.id, { name: event.target.value })}
            />
            <TextField
              label="Texto del peso"
              value={size.weightLabel}
              onChange={(event) =>
                updateSize(size.id, { weightLabel: event.target.value })
              }
            />
            <TextField
              label="Desde (kg)"
              inputMode="decimal"
              value={String(size.minKg)}
              onChange={(event) => updateSize(size.id, { minKg: kg(event.target.value) })}
            />
            <TextField
              label="Hasta (kg)"
              inputMode="decimal"
              value={String(size.maxKg)}
              onChange={(event) => updateSize(size.id, { maxKg: kg(event.target.value) })}
            />
          </div>
          <div className="mt-3 grid gap-3 sm:grid-cols-2">
            {catalog.plans.map((plan) => (
              <TextField
                key={plan.id}
                label={plan.tableLabel || plan.name}
                inputMode="numeric"
                value={String(size.prices?.[plan.id] ?? 0)}
                onChange={(event) =>
                  updateSize(size.id, {
                    prices: {
                      ...(size.prices ?? {}),
                      [plan.id]: money(event.target.value),
                    },
                  })
                }
              />
            ))}
          </div>
          <Button
            type="button"
            variant="quiet"
            className="mt-3 text-error"
            disabled={catalog.sizes.length <= 1}
            onClick={() =>
              onChange({
                ...catalog,
                sizes: catalog.sizes.filter((row) => row.id !== size.id),
              })
            }
          >
            Quitar tamaño
          </Button>
        </div>
      ))}
      <Button type="button" variant="secondary" className="w-fit" onClick={addSize}>
        Agregar tamaño
      </Button>

      <h3 className="text-h3">Pequeñas mascotas</h3>
      {catalog.smallPets.bands.map((band) => (
        <div key={band.id} className="rounded-xl border border-borde-suave p-4">
          <div className="grid gap-3 sm:grid-cols-[1fr_8rem_auto]">
            <TextField
              label="Nombre del tramo"
              value={band.label}
              onChange={(event) =>
                updateSmallBand(band.id, { label: event.target.value })
              }
            />
            <TextField
              label="Hasta (kg)"
              inputMode="decimal"
              value={String(band.maxKg)}
              onChange={(event) =>
                updateSmallBand(band.id, { maxKg: kg(event.target.value) })
              }
            />
            <Button
              type="button"
              variant="quiet"
              className="self-end text-error"
              disabled={catalog.smallPets.bands.length <= 1}
              onClick={() => removeSmallBand(band.id)}
            >
              Quitar
            </Button>
          </div>
          <div className="mt-3 grid gap-3 sm:grid-cols-2">
            <TextField
              label="Individual"
              inputMode="numeric"
              value={String(catalog.smallPets.individual[band.id] ?? 0)}
              onChange={(event) =>
                onChange({
                  ...catalog,
                  smallPets: {
                    ...catalog.smallPets,
                    individual: {
                      ...catalog.smallPets.individual,
                      [band.id]: money(event.target.value),
                    },
                  },
                })
              }
            />
            <TextField
              label="Colectiva"
              inputMode="numeric"
              value={String(catalog.smallPets.colectiva[band.id] ?? 0)}
              onChange={(event) =>
                onChange({
                  ...catalog,
                  smallPets: {
                    ...catalog.smallPets,
                    colectiva: {
                      ...catalog.smallPets.colectiva,
                      [band.id]: money(event.target.value),
                    },
                  },
                })
              }
            />
          </div>
        </div>
      ))}
      <Button
        type="button"
        variant="secondary"
        className="w-fit"
        onClick={addSmallBand}
      >
        Agregar tramo de mascotas chicas
      </Button>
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
