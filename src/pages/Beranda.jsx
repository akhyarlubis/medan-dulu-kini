import { useCallback, useEffect, useRef, useState } from 'react'
import { SITUS, cariSitus, teksSitus, urlFotoLokal } from '../data/situs.js'
import FotoLama from '../lib/FotoLama.jsx'
import { buatGarisTepi } from '../lib/garisTepi.js'
import { useBahasa } from '../lib/bahasa.jsx'
import { adaDemo } from '../data/demo.js'

// Foto "kini" untuk hero: panel KINI dari kartu uji lapangan 21 Des 2026 (plat nomor disamarkan).
// Rasio panel sama dengan foto lama, jadi kedua sisi sejajar. Bila file tidak ada, sisi kanan
// menampilkan garis tepi foto lama, yaitu garis bantu yang sama dengan mode "Garis tepi" di kamera.
const HERO = { situsId: 'balai-kota-lama', fotoKini: '/kini/balai-kota-lama.jpg', tahunKini: '2026' }

// Kartu buatan mahasiswa saat uji lapangan (wajah dan plat nomor sudah disamarkan).
const HASIL_LAPANGAN = [
  { situsId: 'balai-kota-lama', src: '/lapangan/balai-kota-lama.jpg', oleh: 'Zaki', kelompok: 1, w: 1280, h: 530 },
  { situsId: 'kesawan-utara', src: '/lapangan/kesawan-utara.jpg', oleh: 'Izzat, Fahdi', kelompok: 1, w: 1280, h: 536 },
  { situsId: 'masjid-raya', src: '/lapangan/masjid-raya.jpg', oleh: 'Febry, Bintang, Rian', kelompok: 2, w: 1100, h: 964 },
  { situsId: 'istana-maimun', src: '/lapangan/istana-maimun.jpg', oleh: 'Zaki, Febry', kelompok: 2, w: 1280, h: 478 },
]

function geraklah() {
  return !window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
}

function HeroBanding() {
  const { t, bahasa } = useBahasa()
  const asli = cariSitus(HERO.situsId) // referensi tetap, aman untuk useEffect
  const situs = teksSitus(asli, bahasa)
  const wadahRef = useRef(null)
  const animRef = useRef(0)
  const [nilai, setNilai] = useState(50)
  const [rasio, setRasio] = useState(1.29)
  const [kini, setKini] = useState({ jenis: 'memuat' }) // memuat | foto | tepi | kosong

  // Cek foto kini; bila tidak ada, buat garis tepi dari foto lama.
  useEffect(() => {
    let batal = false
    const foto = new Image()
    foto.onload = () => !batal && setKini({ jenis: 'foto', src: HERO.fotoKini })
    foto.onerror = () => {
      const lama = new Image()
      lama.onload = () => {
        if (batal) return
        try {
          setKini({ jenis: 'tepi', src: buatGarisTepi(lama, { lebarMaks: 1000, ambang: 0.87 }) })
        } catch {
          setKini({ jenis: 'kosong' })
        }
      }
      lama.onerror = () => !batal && setKini({ jenis: 'kosong' })
      lama.src = urlFotoLokal(asli)
    }
    foto.src = HERO.fotoKini
    return () => {
      batal = true
    }
  }, [asli])

  // Sekali goyang kecil saat tampil, sebagai isyarat "bisa digeser".
  useEffect(() => {
    if (kini.jenis === 'memuat' || !geraklah()) return
    const mulai = performance.now()
    const durasi = 1600
    const langkah = (sekarang) => {
      const p = Math.min(1, (sekarang - mulai) / durasi)
      setNilai(50 + Math.sin(p * Math.PI * 2) * 18 * (1 - p))
      if (p < 1) animRef.current = requestAnimationFrame(langkah)
    }
    const jeda = setTimeout(() => (animRef.current = requestAnimationFrame(langkah)), 500)
    return () => {
      clearTimeout(jeda)
      cancelAnimationFrame(animRef.current)
    }
  }, [kini.jenis])

  const dariPointer = useCallback((e) => {
    const r = wadahRef.current?.getBoundingClientRect()
    if (!r) return
    cancelAnimationFrame(animRef.current)
    setNilai(Math.max(0, Math.min(100, ((e.clientX - r.left) / r.width) * 100)))
  }, [])

  const labelKanan = kini.jenis === 'foto' ? `${t('hero.kini')} · ${HERO.tahunKini}` : t('hero.kiniMenyusul')

  return (
    <figure className="banding">
      <div
        ref={wadahRef}
        className="banding-wadah"
        style={{ aspectRatio: rasio, maxWidth: `calc(68vh * ${rasio})` }}
        onPointerDown={(e) => {
          e.currentTarget.setPointerCapture(e.pointerId)
          dariPointer(e)
        }}
        onPointerMove={(e) => e.buttons && dariPointer(e)}
      >
        {/* Kanan: kini (foto baru atau garis tepi) */}
        <div className={`banding-kini banding-${kini.jenis}`}>
          {kini.src && (
            <img src={kini.src} alt={kini.jenis === 'foto' ? t('hero.altKini', { nama: situs.nama }) : ''} draggable={false} />
          )}
        </div>
        {/* Kiri: dulu, dipotong sampai garis */}
        <div className="banding-dulu" style={{ clipPath: `inset(0 ${100 - nilai}% 0 0)` }}>
          <FotoLama
            situs={situs}
            lebar={1200}
            onLoad={(e) => {
              const { naturalWidth: w, naturalHeight: h } = e.currentTarget
              if (w && h) setRasio(w / h)
            }}
          />
        </div>
        <span className="banding-label kiri">
          {t('hero.dulu')} · {situs.tahunSingkat}
        </span>
        <span className="banding-label kanan">{labelKanan}</span>
        <div className="banding-garis" style={{ left: `${nilai}%` }} aria-hidden="true">
          <span className="banding-pegangan">
            <svg viewBox="0 0 24 24" width="22" height="22">
              <path d="M9 6l-6 6 6 6M15 6l6 6-6 6" fill="none" stroke="currentColor" strokeWidth="2.2" />
            </svg>
          </span>
        </div>
        <input
          className="sr-only"
          type="range"
          min="0"
          max="100"
          value={Math.round(nilai)}
          aria-label={t('hero.geser')}
          onChange={(e) => {
            cancelAnimationFrame(animRef.current)
            setNilai(+e.target.value)
          }}
        />
      </div>
      <figcaption className="kecil banding-keterangan">
        <span>{t(kini.jenis === 'foto' ? 'hero.keterangan' : 'hero.keteranganTepi', { nama: situs.nama })}</span>
        <details className="banding-info">
          <summary>{t('hero.info')}</summary>
          <p>
            {t('hero.infoIsi', {
              pembuat: situs.foto.pembuat,
              tahun: situs.tahunFoto,
              koleksi: situs.foto.koleksi,
              lisensi: situs.foto.lisensi.nama,
              kanan: kini.jenis === 'foto' ? t('hero.kananFoto') : t('hero.kananTepi'),
            })}{' '}
            {situs.catatanTahun}{' '}
            <a href={`#/situs/${situs.id}`}>{situs.nama} →</a>
          </p>
        </details>
      </figcaption>
    </figure>
  )
}

function IkonLangkah({ nomor }) {
  const umum = { fill: 'none', stroke: 'currentColor', strokeWidth: 1.8, strokeLinecap: 'round', strokeLinejoin: 'round' }
  if (nomor === 1)
    return (
      <svg viewBox="0 0 32 32" width="32" height="32" aria-hidden="true" {...umum}>
        <path d="M16 29s9-8.2 9-15a9 9 0 0 0-18 0c0 6.8 9 15 9 15z" />
        <path d="M12 16v-4l4-3 4 3v4z" />
      </svg>
    )
  if (nomor === 2)
    return (
      <svg viewBox="0 0 32 32" width="32" height="32" aria-hidden="true" {...umum}>
        <rect x="4" y="8" width="18" height="14" rx="2" />
        <rect x="10" y="12" width="18" height="14" rx="2" strokeDasharray="3 2.5" />
      </svg>
    )
  return (
    <svg viewBox="0 0 32 32" width="32" height="32" aria-hidden="true" {...umum}>
      <rect x="4" y="7" width="24" height="18" rx="2" />
      <line x1="16" y1="7" x2="16" y2="25" />
      <path d="M22 3l4 4-4 4" />
    </svg>
  )
}

// Kartu uji lapangan diperbesar di dalam app (bukan tab baru), dengan navigasi dan ajakan mencoba.
function Lightbox({ indeks, setIndeks }) {
  const { t, bahasa } = useBahasa()
  const k = HASIL_LAPANGAN[indeks]
  const s = teksSitus(cariSitus(k.situsId), bahasa)
  const n = HASIL_LAPANGAN.length
  const tutupRef = useRef(null)
  const asalRef = useRef(null)
  const tutup = useCallback(() => setIndeks(null), [setIndeks])
  const pindah = useCallback((d) => setIndeks((i) => (i + d + n) % n), [setIndeks, n])

  useEffect(() => {
    asalRef.current = document.activeElement
    tutupRef.current?.focus()
    const kunci = (e) => {
      if (e.key === 'Escape') tutup()
      else if (e.key === 'ArrowRight') pindah(1)
      else if (e.key === 'ArrowLeft') pindah(-1)
    }
    window.addEventListener('keydown', kunci)
    const gulirAsal = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', kunci)
      document.body.style.overflow = gulirAsal
      asalRef.current?.focus?.()
    }
  }, [tutup, pindah])

  return (
    <div className="lightbox" onClick={tutup}>
      <div
        className="lightbox-isi"
        role="dialog"
        aria-modal="true"
        aria-labelledby="lightbox-judul"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="lightbox-atas">
          <p id="lightbox-judul" className="lightbox-judul">
            {s.nama} <span className="kecil">({indeks + 1}/{n})</span>
          </p>
          <button ref={tutupRef} type="button" className="ikon-tombol lightbox-tutup" onClick={tutup} aria-label={t('galeri.tutup')}>
            <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2.2">
              <path d="M6 6l12 12M18 6L6 18" />
            </svg>
          </button>
        </div>
        <img src={k.src} alt={t('lapangan.alt', { nama: s.nama })} width={k.w} height={k.h} />
        <p className="kecil">{t('lapangan.kredit', { nama: k.oleh, k: k.kelompok })}</p>
        {s.catatanTahun && <p className="kecil">{t('galeri.catatanTahun')}</p>}
        <div className="aksi">
          <button type="button" className="tombol" onClick={() => pindah(-1)}>
            ← {t('galeri.sebelum')}
          </button>
          <button type="button" className="tombol" onClick={() => pindah(1)}>
            {t('galeri.berikut')} →
          </button>
          <a className="tombol tombol-utama" href={`#/situs/${s.id}`}>
            {t('galeri.cobaLokasi')}
          </a>
          {adaDemo(s.id) && (
            <a className="tombol" href={`#/demo/${s.id}`}>
              {t('galeri.cobaDemo')}
            </a>
          )}
        </div>
      </div>
    </div>
  )
}

export default function Beranda() {
  const { t, bahasa } = useBahasa()
  const daftarRef = useRef(null)
  const langkahRef = useRef(null)
  const [lightbox, setLightbox] = useState(null)
  const gulir = (ref) => ref.current?.scrollIntoView({ behavior: geraklah() ? 'smooth' : 'auto', block: 'start' })

  return (
    <main className="isi beranda">
      <section className="pembuka">
        <p className="label-atas">{t('hero.label')}</p>
        <h1 className="judul-besar">{t('hero.judul')}</h1>
        <HeroBanding />
        <p className="pembuka-isi">{t('hero.isi')}</p>
        <div className="aksi">
          <button type="button" className="tombol tombol-utama tombol-besar" onClick={() => gulir(daftarRef)}>
            {t('hero.mulai')}
            <span aria-hidden="true">↓</span>
          </button>
          <a className="tombol tombol-demo" href="#/demo">
            <span>{t('demo.tombol')}</span>
            <span className="tombol-ket">{t('demo.ket')}</span>
          </a>
        </div>
        <p className="kecil">
          <button type="button" className="tautan" onClick={() => gulir(langkahRef)}>
            {t('hero.caraKerja')} ↓
          </button>
        </p>
      </section>

      <section ref={langkahRef} className="bagian-langkah" aria-labelledby="judul-langkah">
        <h2 id="judul-langkah" className="judul-bagian">
          {t('langkah.judul')}
        </h2>
        <ol className="langkah">
          {[1, 2, 3].map((n) => (
            <li key={n}>
              <span className="langkah-ikon">
                <IkonLangkah nomor={n} />
              </span>
              <div>
                <h3>
                  <span className="langkah-nomor">{n}</span> {t(`langkah.${n}.judul`)}
                </h3>
                <p>{t(`langkah.${n}.isi`)}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section className="bagian-lapangan" aria-labelledby="judul-lapangan">
        <h2 id="judul-lapangan" className="judul-bagian">
          {t('lapangan.judul')}
        </h2>
        <p>{t('lapangan.isi')}</p>
        <ul className="galeri-lapangan">
          {HASIL_LAPANGAN.map((k, i) => {
            const s = teksSitus(cariSitus(k.situsId), bahasa)
            return (
              <li key={k.src}>
                <figure>
                  <a
                    href={k.src}
                    aria-label={t('galeri.buka', { nama: s.nama })}
                    onClick={(e) => {
                      if (e.metaKey || e.ctrlKey || e.shiftKey) return
                      e.preventDefault()
                      setLightbox(i)
                    }}
                  >
                    <img
                      src={k.src.replace('.jpg', '-kecil.jpg')}
                      srcSet={`${k.src.replace('.jpg', '-kecil.jpg')} 760w, ${k.src} ${k.w}w`}
                      sizes="(min-width: 900px) 420px, 92vw"
                      alt={t('lapangan.alt', { nama: s.nama })}
                      width={k.w}
                      height={k.h}
                      loading="lazy"
                      decoding="async"
                    />
                  </a>
                  <figcaption className="kecil">
                    <a href={`#/situs/${s.id}`}>{s.nama}</a> · {t('lapangan.kredit', { nama: k.oleh, k: k.kelompok })}
                  </figcaption>
                </figure>
              </li>
            )
          })}
        </ul>
        <p className="kecil">{t('lapangan.catatan')}</p>
        {lightbox !== null && <Lightbox indeks={lightbox} setIndeks={setLightbox} />}
      </section>

      <section ref={daftarRef} aria-labelledby="judul-situs">
        <h2 id="judul-situs" className="judul-bagian">
          {t('daftar.judul', { n: SITUS.length })}
        </h2>
        <ul className="daftar-situs">
          {SITUS.map((asli, i) => {
            const s = teksSitus(asli, bahasa)
            return (
              <li key={s.id}>
                <a className="kartu-situs" href={`#/situs/${s.id}`}>
                  <div className="kartu-gambar">
                    <FotoLama situs={s} className="kartu-foto" lebar={600} />
                    <span className="kartu-nomor">{String(i + 1).padStart(2, '0')}</span>
                    <span className="kartu-tahun">
                      {s.tahunSingkat} <span aria-hidden="true">→</span> {t('hero.kini').toLowerCase()}
                    </span>
                  </div>
                  <div className="kartu-teks">
                    <h3>{s.nama}</h3>
                    <p className="kecil">{s.namaKini}</p>
                    <p>{s.ringkas}</p>
                  </div>
                </a>
              </li>
            )
          })}
        </ul>
      </section>
    </main>
  )
}
