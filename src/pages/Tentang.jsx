import { SITUS, teksSitus } from '../data/situs.js'
import { useBahasa } from '../lib/bahasa.jsx'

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
      <p className="kecil">{t('tentang.kaki')}</p>
    </main>
  )
}
