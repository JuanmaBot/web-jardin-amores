# Paisajes editados — Maps

Edición conservadora de dos fotos reales del predio. Los originales en `fotos-fuente/maps/` no se tocaron. Las imágenes del sitio en `apps/web/public/img/` tampoco se reemplazaron.

Estas salidas **no asignan slots definitivos**. Instagram u otras fotos pueden llegar después.

## Criterio

- Solo tono, luz, color, contraste suave, recorte y un enfoque leve.
- Sin objetos, árboles, flores, personas, edificios ni atardecer inventado.
- Sin rotación: el horizonte se ve usable; enderezar habría inclinado el árbol joven.
- Procesado con `sharp` sobre píxeles existentes. Sin edición generativa.

Ajustes comunes:

- Recuperación suave de altas luces en el lado del sol.
- Levantado leve de sombras en la cortina de eucaliptos.
- Contraste suave.
- Balance un poco más fresco, menos amarillo en el pasto seco.
- Saturación apenas contenida, para no pasar a un verde de postal.
- Enfoque leve.

Los placeholders actuales del sitio se miraron solo por proporción: `hero-parque` y `campo-atardecer` van cerca de 16:9 (1400×788); `predio-sendero` y `predio-jardin` van a 4:3 (1200×900).

## Salidas

### `campo-arboleda-sendero-16x9.jpg`

- Ruta: `D:\Aaa-Documentos\Aaa-Personal\Proyectos\web-jardin-amores\fotos-fuente\editadas\maps\campo-arboleda-sendero-16x9.jpg`
- Fuente: `fotos-fuente/maps/campo-arboleda-sendero.jpg` (4000×3000)
- Recorte: `{ left: 0, top: 0, width: 4000, height: 2250 }` — 16:9 a ancho completo. Se recortó pasto del primer plano y se dejó cielo, copas de eucalipto, sendero y árboles jóvenes.
- Resolución: 4000×2250
- Qué muestra: campo, sendero de tierra, árboles jóvenes, cortina de eucaliptos, cielo despejado, luz de día. Sigue habiendo destello solar a la derecha y un tinglado lejano entre los árboles: son de la foto original.
- Uso posible: `hero-parque` o `campo-atardecer` como paisaje ancho del predio. **No es un atardecer.**
- Veredicto: usable para el sitio como foto real del lugar. El hero actual recorta con `object-[50%_80%]`, así que conviene revisar el encuadre cuando se asigne el slot.

### `campo-arboleda-sendero-4x3.jpg`

- Ruta: `D:\Aaa-Documentos\Aaa-Personal\Proyectos\web-jardin-amores\fotos-fuente\editadas\maps\campo-arboleda-sendero-4x3.jpg`
- Fuente: `fotos-fuente/maps/campo-arboleda-sendero.jpg` (4000×3000)
- Recorte: cuadro nativo 4:3 completo `{ left: 0, top: 0, width: 4000, height: 3000 }`. El original ya era 4:3; no hacía falta un recorte más cerrado para que el sendero se lea.
- Resolución: 4000×3000
- Qué muestra: el mismo predio, con más pasto en primer plano y el sendero hacia la arboleda.
- Uso posible: `predio-sendero`. También puede servir de respaldo 4:3 del campo.
- Veredicto: usable. El sendero se entiende; el pasto irregular y el destello solar quedan a la vista porque son del lugar.

### `campo-arbol-joven-16x9.jpg`

- Ruta: `D:\Aaa-Documentos\Aaa-Personal\Proyectos\web-jardin-amores\fotos-fuente\editadas\maps\campo-arbol-joven-16x9.jpg`
- Fuente: `fotos-fuente/maps/campo-arbol-joven.jpg` (4000×3000)
- Recorte: `{ left: 112, top: 0, width: 3888, height: 2187 }` — 16:9 desde arriba, con un recorte chico a la izquierda para bajar un poco el destello. Un recorte más bajo cortaba la copa y se veía roto.
- Resolución: 3888×2187
- Qué muestra: árbol joven, campo abierto, alambrado, cortina de árboles, cielo. Luz de día, no atardecer.
- Uso posible: `campo-atardecer` o `hero-parque` como paisaje ancho. El slot de planes usa `object-[72%_100%]`, así que el árbol puede quedar más a la izquierda del recorte visible.
- Veredicto: usable. La copa entra entera y el lugar se reconoce. No reemplaza una foto real de atardecer.

### `campo-arbol-joven-4x3.jpg`

- Ruta: `D:\Aaa-Documentos\Aaa-Personal\Proyectos\web-jardin-amores\fotos-fuente\editadas\maps\campo-arbol-joven-4x3.jpg`
- Fuente: `fotos-fuente/maps/campo-arbol-joven.jpg` (4000×3000)
- Recorte: `{ left: 160, top: 0, width: 3840, height: 2880 }` — 4:3 con un recorte leve a la izquierda. Se conservó la copa, el tronco y el campo.
- Resolución: 3840×2880
- Qué muestra: árbol joven en primer plano, campo, alambrado y cortina de fondo.
- Uso posible: `predio-jardin` solo como foto del predio con un árbol joven. Es campo abierto, no un rincón de jardín con flores.
- Veredicto: usable como 4:3 del predio; más justa para `predio-jardin` que las otras salidas de este lote, y mejor si más adelante llega una foto más de jardín.

## Qué no se hizo

- No se inventó atardecer, niebla, flores ni sendero nuevo.
- No se sacó el destello solar, el tinglado lejano ni el alambrado.
- No se copió el look de los placeholders ilustrados del sitio.
- No se publicaron estas fotos en `apps/web/public/img/`.
