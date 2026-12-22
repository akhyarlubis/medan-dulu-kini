import { useState } from 'react'
import { cariSitus, teksSitus, urlPeta } from '../data/situs.js'
import FotoLama from '../lib/FotoLama.jsx'
import { useBahasa } from '../lib/bahasa.jsx'
import { adaDemo } from '../data/demo.js'

export default function Situs({ id }) {
  const { t, bahasa } = useBahasa()
  const situs = teksSitus(cariSitus(id), bahasa)
  if (!situs) {
    return (
      <main className="isi">
        <h1>{t('situs.tidakDitemukan')}</h1>
        <p>
          <a className="tombol" href="#/">
            {t('situs.lihatSemua')}
          </a>
        </p>
      </main>
    )
  }
  const f = situs.foto
  return (
    <main className="isi isi-sempit">
      <p className="remah">
        <a href="#/">{t('situs.semua')}</a>
      </p>
      <h1>{situs.nama}</h1>
      <p className="kecil">
        {situs.namaKini}
        {situs.tahunSingkat && (
          <>
            {' · '}
            <span className="lencana">
              {situs.tahunSingkat} <span aria-hidden="true">→</span> {t('hero.kini').toLowerCase()}
            </span>
          </>
        )}
      </p>

      <figure className="foto-besar">
        <FotoLama situs={situs} />
        {situs.catatanTahun && <figcaption className="kecil catatan-tahun">{situs.catatanTahun}</figcaption>}
      </figure>

      <div className="aksi aksi-lekat">
        <a className="tombol tombol-utama tombol-besar" href={`#/kamera/${situs.id}`}>
          <IkonKamera /> {t('situs.bukaKamera')}
        </a>
        <a className="tombol" href={urlPeta(situs)} target="_blank" rel="noreferrer">
          {t('situs.petunjukArah')}
        </a>
        {adaDemo(situs.id) && (
          <a className="tombol" href={`#/demo/${situs.id}`}>
            {t('demo.tombol')}
          </a>
        )}
      </div>

      {situs.titikDiJalan && (
        <aside className="catatan catatan-aman" aria-labelledby="aman-judul">
          <strong id="aman-judul">
            <span aria-hidden="true">⚠</span> {t('aman.judul')}
          </strong>
          <p>{t('aman.jalan')}</p>
          {situs.titikAman?.keterangan && (
            <p>{t('aman.titik', { titik: bahasa === 'en' && situs.titikAman.en ? situs.titikAman.en : situs.titikAman.keterangan })}</p>
          )}
        </aside>
      )}

      {situs.kondisi && (
        <aside className="catatan" aria-labelledby="kondisi-judul">
          <strong id="kondisi-judul">{t('situs.kondisi')}</strong>
          <p>{situs.kondisi}</p>
        </aside>
      )}

      <section>
        <h2>{t('situs.ceritanya')}</h2>
        <p>{situs.cerita}</p>
        <h2>{t('situs.caraMemotret')}</h2>
        <p>{situs.petunjuk}</p>
      </section>

      {f && (
        <details className="tentang-foto">
          <summary>{t('situs.tentangFoto')}</summary>
          <p className="kecil">
            <em lang="nl">{f.judulArsip}</em>. {f.pembuat}, {situs.tahunFoto}. {f.koleksi} ({f.nomor}),{' '}
            <a href={f.lisensi.url} target="_blank" rel="noreferrer">
              {f.lisensi.nama}
            </a>
            .{' '}
            <a href={f.sumber} target="_blank" rel="noreferrer">
              {t('situs.sumber')}
            </a>
          </p>
        </details>
      )}

      {situs.verifikasi?.length > 0 && <BantuMemastikan situs={situs} />}
    </main>
  )
}

function IkonKamera() {
  return (
    <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M4 8h3l2-3h6l2 3h3a1 1 0 0 1 1 1v9a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V9a1 1 0 0 1 1-1z" />
      <circle cx="12" cy="13" r="3.5" />
    </svg>
  )
}

// Ajakan warga: pertanyaan yang belum terjawab soal foto lama situs ini.
// "Kirim info" membuka aplikasi email dengan penerima, subjek, dan isi terisi.
// "Salin teks" untuk yang mengirim lewat WhatsApp atau media sosial.
const EMAIL_INFO = 'akhyarlbs@pancabudi.ac.id' // ditetapkan pemilik proyek, 20 Des 2026

function BantuMemastikan({ situs }) {
  const { t } = useBahasa()
  const [status, setStatus] = useState('')
  const subjek = t('bantu.subjek', { nama: situs.nama })
  const isi =
    `${t('bantu.situs')}: ${situs.nama} (${situs.namaKini})\n\n` +
    situs.verifikasi.map((v, i) => `${i + 1}. ${v}\n   ${t('bantu.jawaban')}: \n`).join('\n') +
    `\n${t('bantu.sumber')}: \n`
  const mailto = `mailto:${EMAIL_INFO}?subject=${encodeURIComponent(subjek)}&body=${encodeURIComponent(isi)}`

  async function salin() {
    try {
      await navigator.clipboard.writeText(`${subjek}\n\n${isi}`)
      setStatus(t('bantu.tersalin', { email: EMAIL_INFO }))
    } catch {
      setStatus(t('bantu.gagalSalin'))
    }
  }

  return (
    <aside className="catatan" aria-labelledby="bantu-judul">
      <strong id="bantu-judul">{t('bantu.judul')}</strong>
      <p className="kecil">{t('bantu.isi')}</p>
      <ul>
        {situs.verifikasi.map((v) => (
          <li key={v}>{v}</li>
        ))}
      </ul>
      <div className="aksi">
        <a className="tombol tombol-utama" href={mailto}>
          {t('bantu.kirim')}
        </a>
        <button type="button" className="tombol" onClick={salin}>
          {t('bantu.salin')}
        </button>
      </div>
      <p className="kecil" role="status" aria-live="polite">
        {status}
      </p>
    </aside>
  )
}
