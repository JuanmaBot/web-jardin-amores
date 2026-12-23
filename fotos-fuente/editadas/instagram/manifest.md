# Predio editado — Instagram

Edición conservadora de las dos fotos reales del predio guardadas desde el feed público. Los originales en `fotos-fuente/instagram/` no se tocaron. Las imágenes del sitio en `apps/web/public/img/` tampoco se reemplazaron.

Estas salidas **no asignan slots definitivos**.

## Criterio

- Solo recorte, tono, luz y color.
- Sin objetos, pasto, árboles, cielo ni animales inventados o tapados.
- Sin relleno generativo y sin upscale.
- Recorte 4:3 a ancho nativo: es el paisaje horizontal más honesto que cada vertical puede sostener. Un 16:9 habría dejado una franja más baja y más pobre.
- Enderezado medido (~1,0° en el sendero, ~0,6° en el jardín) y **no aplicado**: rotar habría remuestreado y recortado píxeles de archivos ya chicos, y el horizonte no se ve torcido a simple vista.

Ajustes comunes:

- Balance apenas más cálido.
- Contención suave de altas luces.
- Levantado leve de sombras.
- Contraste suave.
- Saturación contenida en el pasto seco, para no pintarlo de verde.

## Salidas

### `predio-sendero-4x3.jpg`

- Ruta: `D:\Aaa-Documentos\Aaa-Personal\Proyectos\web-jardin-amores\fotos-fuente\editadas\instagram\predio-sendero-4x3.jpg`
- Fuente: `fotos-fuente/instagram/predio-sendero-DUBYLZREXlI-cover.jpg` (640×1136)
- Recorte: `{ left: 0, top: 218, width: 640, height: 480 }` — 4:3 a ancho completo. Se dejó cielo, copas, cortina de pinos, árboles jóvenes, casilla y el arranque del sendero de tierra. Se recortó cielo vacío de arriba y pasto seco de primer plano.
- Resolución: 640×480
- Qué muestra: sendero de tierra, pasto seco, árboles jóvenes con tutor, pinos, cielo nublado y casilla. Sigue habiendo un punto oscuro lejano junto a la casilla: es de la foto original y no se identifica.
- Personas: no identificables.
- Animales: no.
- Uso posible: `predio-sendero` solo como foto chica. El slot del sitio pide 640 y 1200 px de ancho; esta salida cubre el 640 y queda muy por debajo del 1200 / placeholder 1200×900.
- Veredicto: **usable con reservas fuertes**. El lugar se lee y no hay animales. La resolución es baja, la compresión de Instagram se ve en el pasto y en la casilla, y el archivo es demasiado chico para hero o para una tarjeta grande en desktop.

### `predio-jardin-4x3.jpg`

- Ruta: `D:\Aaa-Documentos\Aaa-Personal\Proyectos\web-jardin-amores\fotos-fuente\editadas\instagram\predio-jardin-4x3.jpg`
- Fuente: `fotos-fuente/instagram/predio-jardin-DUrFclNklfU-t32.00.jpg` (720×1280)
- Recorte: `{ left: 0, top: 96, width: 720, height: 540 }` — 4:3 a ancho completo. Se dejó cielo, pinos, árboles jóvenes, casillas, sombras largas y campo. El recorte inferior queda en y=636, lejos de la cabeza del perro (empieza cerca de y=1040).
- Resolución: 720×540
- Qué muestra: campo abierto, pasto seco, árboles jóvenes, cortina de pinos, cielo, sombras y casillas. Siguen las hojas del borde superior derecho: son de la foto original.
- Cabeza de perro del borde inferior: **no aparece**. Salió con el recorte.
- Perro chico a lo lejos: **sigue visible**, cerca de las casillas. Sacarlo pedía cortar la cortina de árboles o quedarse solo con pasto; eso destruía la foto del predio.
- Personas: no.
- Uso posible: `predio-jardin` solo como foto chica del campo. No sirve de hero.
- Veredicto: **usable con reservas**. Es la vista más amplia del predio en este lote y el perro de primer plano ya no está. Queda el perro lejano, el pasto seco, las casillas de la guardería y una resolución baja frente al placeholder 1200×900.

## Qué no se hizo

- No se tapó el perro lejano, la casilla, los tutores ni el punto oscuro junto a la casilla.
- No se inventó césped verde, atardecer ni cielo despejado en el sendero.
- No se agrandó ningún archivo para fingir detalle.
- No se publicaron estas fotos en `apps/web/public/img/`.
- No se marcaron como hero.

## Comparación rápida

| Archivo | Recorte | Animales | Resolución | Veredicto |
| --- | --- | --- | --- | --- |
| `predio-sendero-4x3.jpg` | 4:3, 640×480, y=218 | ninguno | baja | usable con reservas fuertes |
| `predio-jardin-4x3.jpg` | 4:3, 720×540, y=96 | perro lejano; cabeza fuera | baja | usable con reservas |
