import assert from 'node:assert/strict'
import { describe, it } from 'node:test'
import {
  localAssetName,
  serviceFallbackImagePath,
  serviceLocalImageName,
} from './site-photos.ts'

describe('serviceLocalImageName', () => {
  it('extrae el nombre base de rutas /img', () => {
    assert.equal(
      serviceLocalImageName('/img/campo-atardecer-1400.webp'),
      'campo-atardecer',
    )
  })

  it('devuelve undefined si no hay imagen', () => {
    assert.equal(serviceLocalImageName(''), undefined)
    assert.equal(
      serviceLocalImageName('https://res.cloudinary.com/demo/image/upload/x.webp'),
      undefined,
    )
  })
})

describe('serviceFallbackImagePath', () => {
  it('devuelve URL de Cloudinary por slug del servicio', () => {
    assert.match(serviceFallbackImagePath('cremacion'), /res\.cloudinary\.com/)
    assert.match(
      serviceFallbackImagePath('cremacion'),
      /servicio-campo-atardecer/,
    )
  })
})

describe('localAssetName', () => {
  it('solo acepta rutas con ancho en el nombre', () => {
    assert.equal(localAssetName('/img/predio-jardin-1200.webp'), 'predio-jardin')
    assert.equal(localAssetName('/img/predio-jardin.webp'), undefined)
  })
})