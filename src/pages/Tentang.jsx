import { SITUS, teksSitus, cariSitus } from '../data/situs.js'
import { useBahasa } from '../lib/bahasa.jsx'

// Kontributor uji lapangan 21 Des 2026 (nama depan saja, dengan izin mereka, lisensi CC BY 4.0).
const KONTRIBUTOR = [
  { situs: 'balai-kota-lama', nama: 'Zaki' },
  { situs: 'kesawan-utara', nama: 'Izzat, Fahdi' },
  { situs: 'kesawan-selatan', nama: 'Monica, Akbar' },
  { situs: 'istana-maimun', nama: 'Zaki, Febry' },
  { situs: 'masjid-raya', nama: 'Febry, Bintang, Rian' },
]

export default function Tentang() {
  const { t, bahasa } = useBahasa()
  return (
    <main className="isi isi-sempit">
      <h1>{t('tentang.judul')}</h1>
      <p>{t('tentang.isi')}</p>
      <h2>{t('tentang.privasi')}</h2>
      <p>{t('tentang.privasiIsi')}</p>
      <h2>{t('tentang.kredit')}</h2>
      <ul className="kredit">
        {SITUS.filter((s) => s.foto).map((asli) => {
          const s = teksSitus(asli, bahasa)
          return (
            <li key={s.id}>
              <strong>{s.nama}</strong>: “{s.foto.judulArsip}”, {s.foto.pembuat}, {s.tahunFoto}. {s.foto.koleksi},{' '}
              {s.foto.nomor}.{' '}
              <a href={s.foto.lisensi.url} target="_blank" rel="noreferrer">
                {s.foto.lisensi.nama}
              </a>
              ,{' '}
              <a href={s.foto.sumber} target="_blank" rel="noreferrer">
                {t('tentang.sumber')}
              </a>
              .
            </li>
          )
        })}
      </ul>
      <h2>{t('tentang.uji')}</h2>
      <p>{t('tentang.ujiIsi')}</p>
      <ul className="kredit">
        {KONTRIBUTOR.map((k) => (
          <li key={k.situs}>
            <strong>{teksSitus(cariSitus(k.situs), bahasa).nama}</strong>: {k.nama}
          </li>
        ))}
      </ul>
      <p className="kecil">{t('tentang.ujiLisensi')}</p>
      <p className="kecil">{t('tentang.kaki')}</p>
    </main>
  )
}
