// Convierte las fotos originales a WebP en los tamaños que usa el sitio.
// Uso: node scripts/optimize-images.mjs <carpeta-con-originales>
import { mkdir } from 'node:fs/promises'
import path from 'node:path'
import sharp from 'sharp'

const source = process.argv[2]
if (!source) {
  console.error('Falta la carpeta de originales.')
  process.exit(1)
}

const web = 'apps/web/public/img'
const core = 'packages/core/src/assets'

/** [archivo original, carpeta destino, anchos] */
const jobs = [
  ['hero-parque', web, [800, 1400]],
  ['campo-atardecer', web, [800, 1400]],
  ['predio-sendero', web, [640, 1200]],
  ['predio-jardin', web, [640, 1200]],
  ['manos-plantando', web, [640, 1000]],
  ['homenaje-mora', core, [800]],
  ['homenaje-simon', core, [800]],
  ['homenaje-copito', core, [800]],
  ['homenaje-lola', core, [800]],
  ['homenaje-tango', core, [800]],
  ['homenaje-pampa', core, [800]],
]

await mkdir(web, { recursive: true })
await mkdir(core, { recursive: true })

for (const [name, dir, widths] of jobs) {
  const input = path.join(source, `${name}.jpg`)
  const meta = await sharp(input).metadata()
  for (const width of widths) {
    const suffix = widths.length > 1 ? `-${width}` : ''
    const output = path.join(dir, `${name}${suffix}.webp`)
    await sharp(input)
      .resize({ width, withoutEnlargement: false, kernel: 'lanczos3' })
      .webp({ quality: 78 })
      .toFile(output)
    console.log(`${output} (original ${meta.width}x${meta.height})`)
  }
}

// Imagen para compartir en redes (Open Graph).
await sharp(path.join(source, 'hero-parque.jpg'))
  .resize({ width: 1200, height: 630, fit: 'cover' })
  .jpeg({ quality: 82 })
  .toFile(path.join(web, 'og-default.jpg'))
