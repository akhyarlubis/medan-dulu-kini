import { useState } from 'react'
import { cariSitus, urlPeta } from '../data/situs.js'
import FotoLama from '../lib/FotoLama.jsx'

export default function Situs({ id }) {
  const situs = cariSitus(id)
  if (!situs) {
    return (
      <main className="isi">
        <h1>Situs tidak ditemukan</h1>
        <p>
          <a className="tombol" href="#/">Lihat semua situs</a>
        </p>
      </main>
    )
  }
  const f = situs.foto
  return (
    <main className="isi">
      <p>
        <a href="#/">← Semua situs</a>
      </p>
      <h1>{situs.nama}</h1>
      <p className="kecil">{situs.namaKini}</p>

      <figure className="foto-besar">
        <FotoLama situs={situs} />
        {f && (
          <figcaption>
            <em>{f.judulArsip}</em>. {f.pembuat}, {situs.tahunFoto}. {f.koleksi} ({f.nomor}),{' '}
            <a href={f.lisensi.url} target="_blank" rel="noreferrer">
              {f.lisensi.nama}
            </a>
            .{' '}
            <a href={f.sumber} target="_blank" rel="noreferrer">
              Sumber
            </a>
          </figcaption>
        )}
      </figure>

      <div className="aksi">
        <a className="tombol tombol-utama" href={`#/kamera/${situs.id}`}>
          Buka kamera Dulu &amp; Kini
        </a>
        <a className="tombol" href={urlPeta(situs)} target="_blank" rel="noreferrer">
          Petunjuk arah
        </a>
      </div>

      <section>
        <h2>Ceritanya</h2>
        <p>{situs.cerita}</p>
        <h2>Cara memotret</h2>
        <p>{situs.petunjuk}</p>
      </section>

      {situs.verifikasi?.length > 0 && <BantuMemastikan situs={situs} />}
    </main>
  )
}

// Ajakan warga: pertanyaan yang belum terjawab soal foto lama situs ini.
// "Kirim info" membuka aplikasi email dengan penerima, subjek, dan isi terisi.
// "Salin teks" untuk yang mengirim lewat WhatsApp atau media sosial.
const EMAIL_INFO = 'akhyarlbs@pancabudi.ac.id' // ditetapkan pemilik proyek, 20 Des 2026

function BantuMemastikan({ situs }) {
  const [status, setStatus] = useState('')
  const subjek = `Medan Dulu & Kini: info untuk ${situs.nama}`
  const isi =
    `Situs: ${situs.nama} (${situs.namaKini})\n\n` +
    situs.verifikasi.map((v, i) => `${i + 1}. ${v}\n   Jawaban saya: \n`).join('\n') +
    `\nSumber atau cara saya tahu (opsional): \n`
  const mailto = `mailto:${EMAIL_INFO}?subject=${encodeURIComponent(subjek)}&body=${encodeURIComponent(isi)}`

  async function salin() {
    try {
      await navigator.clipboard.writeText(`${subjek}\n\n${isi}`)
      setStatus(`Teks tersalin. Tempel di pesan Anda, lalu kirim ke ${EMAIL_INFO}.`)
    } catch {
      setStatus('Gagal menyalin. Silakan pakai tombol Kirim info.')
    }
  }

  return (
    <aside className="catatan" aria-labelledby="bantu-judul">
      <strong id="bantu-judul">Bantu kami memastikan</strong>
      <p className="kecil">
        Arsip foto lama tidak selalu lengkap. Kalau Anda tahu jawabannya, dari ingatan, keluarga, atau sumber
        tertulis, kabari kami.
      </p>
      <ul>
        {situs.verifikasi.map((v) => (
          <li key={v}>{v}</li>
        ))}
      </ul>
      <div className="aksi">
        <a className="tombol tombol-utama" href={mailto}>
          Kirim info
        </a>
        <button type="button" className="tombol" onClick={salin}>
          Salin teks
        </button>
      </div>
      <p className="kecil" role="status" aria-live="polite">
        {status}
      </p>
    </aside>
  )
}
