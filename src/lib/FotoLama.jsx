import { useState } from 'react'
import { urlFotoIIIF, urlFotoLokal } from '../data/situs.js'
import { useBahasa } from './bahasa.jsx'

// Menampilkan foto lama: coba file lokal dulu, lalu server IIIF, lalu placeholder.
// `situs` sebaiknya sudah lewat teksSitus() supaya teks alt ikut bahasa yang dipilih.
export default function FotoLama({ situs, className = '', style, imgRef, onLoad, lebar = 1200 }) {
  const { t } = useBahasa()
  const [tahap, setTahap] = useState(0) // 0 lokal, 1 IIIF, 2 gagal

  if (!situs.foto || tahap === 2) {
    return (
      <div className={`foto-kosong ${className}`} style={style} role="img" aria-label={t('foto.belumAda')}>
        <span>{situs.foto ? t('foto.gagal') : t('foto.dicari')}</span>
      </div>
    )
  }

  const src = tahap === 0 ? urlFotoLokal(situs) : urlFotoIIIF(situs, lebar)
  const nama = situs.tahunFoto ? `${situs.nama} (${situs.tahunFoto})` : situs.nama
  return (
    <img
      ref={imgRef}
      key={src}
      src={src}
      crossOrigin={tahap === 1 ? 'anonymous' : undefined}
      alt={t('foto.alt', { nama })}
      className={className}
      style={style}
      onLoad={onLoad}
      onError={() => setTahap((x) => x + 1)}
      draggable={false}
    />
  )
}
