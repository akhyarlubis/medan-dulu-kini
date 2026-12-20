import { SITUS } from '../data/situs.js'

export default function Tentang() {
  return (
    <main className="isi">
      <h1>Tentang Medan Dulu &amp; Kini</h1>
      <p>
        Medan Dulu &amp; Kini mengajak anak muda Medan melihat kotanya lewat foto lama. Datangi bangunan tua, tumpuk
        foto arsipnya di atas kamera ponsel, cari sudut yang sama, lalu bagikan perbandingannya.
      </p>
      <h2>Privasi</h2>
      <p>
        Kamera dan foto Anda diproses di ponsel Anda sendiri. Versi ini tidak mengunggah foto ke server mana pun. Kartu
        Dulu &amp; Kini hanya tersimpan bila Anda mengunduh atau membagikannya.
      </p>
      <h2>Kredit foto lama</h2>
      <ul className="kredit">
        {SITUS.filter((s) => s.foto).map((s) => (
          <li key={s.id}>
            <strong>{s.nama}</strong>: “{s.foto.judulArsip}”, {s.foto.pembuat}, {s.tahunFoto}. {s.foto.koleksi},{' '}
            {s.foto.nomor}.{' '}
            <a href={s.foto.lisensi.url} target="_blank" rel="noreferrer">
              {s.foto.lisensi.nama}
            </a>
            ,{' '}
            <a href={s.foto.sumber} target="_blank" rel="noreferrer">
              sumber
            </a>
            .
          </li>
        ))}
      </ul>
      <p className="kecil">
        Dibangun dengan AWS Amplify untuk hackathon “Amplify Your Ideas”. Kode sumber berlisensi MIT.
      </p>
    </main>
  )
}
