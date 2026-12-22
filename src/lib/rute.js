import { useEffect, useState } from 'react'

// Router hash sederhana: #/ , #/situs/<id>, #/kamera/<id>, #/demo, #/demo/<id>, #/tentang
// Hash dipakai supaya tautan langsung & muat ulang selalu jalan di hosting statis.
export function bacaRute() {
  const h = window.location.hash.replace(/^#/, '') || '/'
  const bagian = h.split('/').filter(Boolean)
  if (bagian.length === 0) return { halaman: 'beranda' }
  if (bagian[0] === 'situs' && bagian[1]) return { halaman: 'situs', id: decodeURIComponent(bagian[1]) }
  if (bagian[0] === 'kamera' && bagian[1]) return { halaman: 'kamera', id: decodeURIComponent(bagian[1]) }
  if (bagian[0] === 'demo' && bagian[1]) return { halaman: 'kamera', id: decodeURIComponent(bagian[1]), demo: true }
  if (bagian[0] === 'demo') return { halaman: 'demo' }
  if (bagian[0] === 'tentang') return { halaman: 'tentang' }
  return { halaman: 'tidak-ditemukan' }
}

export function useRute() {
  const [rute, setRute] = useState(bacaRute)
  useEffect(() => {
    const ubah = () => {
      setRute(bacaRute())
      window.scrollTo(0, 0)
    }
    window.addEventListener('hashchange', ubah)
    return () => window.removeEventListener('hashchange', ubah)
  }, [])
  return rute
}
