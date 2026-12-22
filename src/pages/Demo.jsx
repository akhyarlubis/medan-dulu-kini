import { cariSitus, teksSitus } from '../data/situs.js'
import { DEMO } from '../data/demo.js'
import { useBahasa } from '../lib/bahasa.jsx'

// Pilihan situs untuk mode demo: tiap situs memakai foto uji lapangan sebagai pengganti kamera.
export default function Demo() {
  const { t, bahasa } = useBahasa()
  return (
    <main className="isi">
      <p className="remah">
        <a href="#/">{t('demo.kembali')}</a>
      </p>
      <h1>{t('demo.judul')}</h1>
      <p>{t('demo.isi')}</p>
      <ul className="daftar-demo">
        {Object.entries(DEMO).map(([id, d]) => {
          const s = teksSitus(cariSitus(id), bahasa)
          return (
            <li key={id}>
              <a className="kartu-demo" href={`#/demo/${id}`}>
                <img src={d.src} alt="" width="600" height="320" loading="lazy" decoding="async" />
                <span className="kartu-demo-teks">
                  <strong>{s.nama}</strong>
                  <span className="kecil">
                    {s.tahunSingkat} → 2026
                  </span>
                  <span className="tombol tombol-utama">{t('demo.coba')}</span>
                </span>
              </a>
            </li>
          )
        })}
      </ul>
      <p className="kecil">{t('lapangan.catatan')}</p>
    </main>
  )
}
