# Reparos editados — Maps

Edición conservadora de dos fotos reales e imperfectas del predio. Los originales en `fotos-fuente/maps/` no se tocaron. Las imágenes del sitio en `apps/web/public/img/` tampoco se reemplazaron.

Estas salidas **no asignan slots definitivos**. Hay paisajes más limpios en el mismo lote (`manifest-paisajes.md`).

## Criterio

- Solo tono, luz, color, contraste suave, recorte, enderezado leve y un enfoque leve.
- Sin objetos, pasto, árboles ni cielo inventados.
- Sin relleno generativo. La pileta y el cartel **FINCA SANTA MARIA REINA** se sacaron solo con recorte.
- Recortes 4:3, con la mayor resolución que el recorte honesto permitió.
- Sin personas.

Ajustes comunes:

- Balance apenas más neutro.
- Levantado leve de sombras.
- Contención suave de altas luces.
- Contraste suave.
- Saturación apenas contenida.
- Enfoque leve.

## Salidas

### `predio-jardin.jpg`

- Ruta: `D:\Aaa-Documentos\Aaa-Personal\Proyectos\web-jardin-amores\fotos-fuente\editadas\maps\predio-jardin.jpg`
- Fuente: `fotos-fuente/maps/predio-jardin-pileta.jpg` (4208×3120)
- Recorte: lado derecho del original, a partir de x≈3288, para dejar afuera la pileta y el deck de madera. Ventana de trabajo `{ left: 3288, top: 1240, width: 920, height: 768 }`, enderezado −0,6°, recorte final 4:3.
- Resolución: 896×672
- Qué muestra: césped, árboles jóvenes con tutor, cortina de fondo y hojas del árbol de primer plano. Siguen viéndose tutores, tierra irregular y sombra: son de la foto original.
- Pileta: **no aparece**. El deck y los postes de la pileta quedaron fuera del recorte.
- Cartel: no había cartel en esta foto.
- Personas: no
- Uso posible: `predio-jardin` solo como foto chica del predio. No sirve de hero: el recorte es cerrado y el follaje de primer plano ocupa la parte alta.
- Veredicto: **usable con reservas**. Ya no se lee como pileta de guardería. Queda justa de resolución frente al placeholder 1200×900 y no muestra el jardín amplio.

### `predio-sendero.jpg`

- Ruta: `D:\Aaa-Documentos\Aaa-Personal\Proyectos\web-jardin-amores\fotos-fuente\editadas\maps\predio-sendero.jpg`
- Fuente: `fotos-fuente/maps/predio-sendero-cartel.jpg` (1441×960)
- Recorte: se enderezó −1,8° para dejar el muro más vertical y se tomó el lado derecho, después del muro. En la imagen ya rotada: `{ left: 712, top: 214, width: 732, height: 549 }`.
- Resolución: 732×549
- Qué muestra: césped, árboles jóvenes, sendero de tierra, cielo, casas contenedor, autos y cortina de eucaliptos. Sigue habiendo una línea de destello en el cielo: es de la foto original.
- Cartel Santa María Reina: **no aparece**. El muro y el cartel quedaron fuera del recorte.
- Pileta: no había pileta en esta foto.
- Personas: no
- Uso posible: `predio-sendero` solo con reservas. No usar como hero.
- Veredicto: **usable con reservas**. El cartel ya no está. El recorte honesto todavía muestra el uso actual del predio (casas contenedor y autos). Un recorte más cerrado para ocultar esas casas dejaba solo un parche de pasto, demasiado chico y pobre para el sitio. Resolución baja frente al placeholder 1200×900.

## Qué no se hizo

- No se tapó la pileta ni el cartel con pasto inventado.
- No se sacaron las casas contenedor, los autos, los tutores ni el destello.
- No se publicaron estas fotos en `apps/web/public/img/`.
- No se marcaron como hero.

## Comparación rápida

| Archivo | Recorte | Pileta / cartel | Veredicto |
| --- | --- | --- | --- |
| `predio-jardin.jpg` | 4:3, 896×672, derecha del original | pileta fuera | usable con reservas |
| `predio-sendero.jpg` | 4:3, 732×549, derecha del muro | cartel fuera | usable con reservas |
