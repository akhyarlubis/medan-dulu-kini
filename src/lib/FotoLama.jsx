import { useState } from 'react'
import { urlFotoIIIF, urlFotoLokal } from '../data/situs.js'

// Menampilkan foto lama: coba file lokal dulu, lalu server IIIF, lalu placeholder.
export default function FotoLama({ situs, className = '', style, imgRef, onLoad, lebar = 1200 }) {
  const [tahap, setTahap] = useState(0) // 0 lokal, 1 IIIF, 2 gagal

  if (!situs.foto || tahap === 2) {
    return (
      <div className={`foto-kosong ${className}`} style={style} role="img" aria-label="Foto lama belum tersedia">
        <span>{situs.foto ? 'Foto lama gagal dimuat' : 'Foto lama sedang dicari'}</span>
      </div>
    )
  }

  const src = tahap === 0 ? urlFotoLokal(situs) : urlFotoIIIF(situs, lebar)
  return (
    <img
      ref={imgRef}
      key={src}
      src={src}
      crossOrigin={tahap === 1 ? 'anonymous' : undefined}
      alt={`Foto lama: ${situs.nama}${situs.tahunFoto ? ` (${situs.tahunFoto})` : ''}`}
      className={className}
      style={style}
      onLoad={onLoad}
      onError={() => setTahap((t) => t + 1)}
      draggable={false}
    />
  )
}
