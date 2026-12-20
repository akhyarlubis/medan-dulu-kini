import { SITUS } from '../data/situs.js'
import FotoLama from '../lib/FotoLama.jsx'

export default function Beranda() {
  return (
    <main className="isi">
      <section className="pembuka">
        <h1>Berdiri di tempat yang sama, seratus tahun kemudian.</h1>
        <p>
          Pilih bangunan tua di Medan, datangi tempatnya, lalu arahkan kamera ponsel. Foto lamanya muncul di atas
          kamera, jadi Anda bisa mencari sudut yang sama dan membuat kartu <strong>Dulu &amp; Kini</strong> untuk
          dibagikan.
        </p>
      </section>

      <h2 className="judul-bagian">Situs ({SITUS.length})</h2>
      <ul className="daftar-situs">
        {SITUS.map((s) => (
          <li key={s.id}>
            <a className="kartu-situs" href={`#/situs/${s.id}`}>
              <FotoLama situs={s} className="kartu-foto" lebar={600} />
              <div className="kartu-teks">
                <h3>{s.nama}</h3>
                <p className="kecil">{s.namaKini}</p>
                <p>{s.ringkas}</p>
                {s.tahunFoto && <span className="lencana">Foto: {s.tahunFoto}</span>}
              </div>
            </a>
          </li>
        ))}
      </ul>
    </main>
  )
}
