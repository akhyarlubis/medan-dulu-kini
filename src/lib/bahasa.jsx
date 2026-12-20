import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'
import { TEKS } from '../data/teks.js'

// Dwibahasa sederhana (ID/EN) tanpa pustaka tambahan.
// Pilihan disimpan di localStorage; kunjungan pertama mengikuti bahasa peramban.
const KUNCI = 'mdk-bahasa'
export const BAHASA = ['id', 'en']

function bahasaAwal() {
  try {
    const tersimpan = localStorage.getItem(KUNCI)
    if (BAHASA.includes(tersimpan)) return tersimpan
  } catch {}
  const peramban = (navigator.languages || [navigator.language || 'id']).map((l) => l.toLowerCase())
  // Pengguna utama di Medan: utamakan Indonesia kecuali peramban jelas berbahasa lain.
  if (peramban.some((l) => l.startsWith('id') || l.startsWith('ms'))) return 'id'
  return peramban[0]?.startsWith('en') ? 'en' : 'id'
}

const KonteksBahasa = createContext(null)

export function PenyediaBahasa({ children }) {
  const [bahasa, setBahasaState] = useState(bahasaAwal)

  useEffect(() => {
    document.documentElement.lang = bahasa
    try {
      localStorage.setItem(KUNCI, bahasa)
    } catch {}
  }, [bahasa])

  const setBahasa = useCallback((b) => BAHASA.includes(b) && setBahasaState(b), [])

  // t('kunci', { nama: 'x' }) -> teks dengan {nama} diganti. Jatuh ke Indonesia bila kunci EN belum ada.
  const t = useCallback(
    (kunci, isian) => {
      let s = TEKS[bahasa]?.[kunci] ?? TEKS.id[kunci] ?? kunci
      if (isian) for (const [k, v] of Object.entries(isian)) s = s.replaceAll(`{${k}}`, v)
      return s
    },
    [bahasa],
  )

  const nilai = useMemo(() => ({ bahasa, setBahasa, t }), [bahasa, setBahasa, t])
  return <KonteksBahasa.Provider value={nilai}>{children}</KonteksBahasa.Provider>
}

export function useBahasa() {
  const k = useContext(KonteksBahasa)
  if (!k) throw new Error('useBahasa harus di dalam PenyediaBahasa')
  return k
}

export function PilihBahasa() {
  const { bahasa, setBahasa, t } = useBahasa()
  return (
    <div className="pilih-bahasa" role="group" aria-label={t('bahasa.label')}>
      {BAHASA.map((b) => (
        <button
          key={b}
          type="button"
          lang={b}
          aria-pressed={bahasa === b}
          className={bahasa === b ? 'aktif' : ''}
          onClick={() => setBahasa(b)}
        >
          {b.toUpperCase()}
        </button>
      ))}
    </div>
  )
}
