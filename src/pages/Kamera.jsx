import { useCallback, useEffect, useRef, useState } from 'react'
import { cariSitus } from '../data/situs.js'
import FotoLama from '../lib/FotoLama.jsx'
import { buatKartu } from '../lib/kartu.js'

function pesanGalatKamera(err) {
  if (!window.isSecureContext) return 'Kamera hanya bisa dibuka lewat alamat https://.'
  if (!navigator.mediaDevices?.getUserMedia) return 'Peramban ini tidak mendukung kamera web.'
  switch (err?.name) {
    case 'NotAllowedError':
    case 'SecurityError':
      return 'Izin kamera ditolak. Izinkan kamera di pengaturan peramban, lalu coba lagi.'
    case 'NotFoundError':
    case 'OverconstrainedError':
      return 'Kamera tidak ditemukan di perangkat ini.'
    case 'NotReadableError':
      return 'Kamera sedang dipakai aplikasi lain. Tutup aplikasi itu, lalu coba lagi.'
    default:
      return 'Kamera gagal dibuka.'
  }
}

export default function Kamera({ id }) {
  const situs = cariSitus(id)
  const videoRef = useRef(null)
  const fotoLamaRef = useRef(null)
  const galeriRef = useRef(null)
  const streamRef = useRef(null)

  const [status, setStatus] = useState('meminta') // meminta | aktif | galat | galeri
  const [galat, setGalat] = useState('')
  const [mode, setMode] = useState('tumpuk') // tumpuk | geser
  const [nilai, setNilai] = useState(50)
  const [rasio, setRasio] = useState(4 / 3)
  const [fotoGaleri, setFotoGaleri] = useState(null) // object URL
  const [hasil, setHasil] = useState(null) // { url, blob }
  const [sibuk, setSibuk] = useState(false)
  const [pesan, setPesan] = useState('')

  const hentikanKamera = useCallback(() => {
    streamRef.current?.getTracks().forEach((t) => t.stop())
    streamRef.current = null
  }, [])

  const mulaiKamera = useCallback(async () => {
    setStatus('meminta')
    setGalat('')
    try {
      if (!window.isSecureContext || !navigator.mediaDevices?.getUserMedia) throw new Error('tidak didukung')
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: { ideal: 'environment' }, width: { ideal: 1920 }, height: { ideal: 1080 } },
        audio: false,
      })
      streamRef.current = stream
      if (videoRef.current) {
        videoRef.current.srcObject = stream
        await videoRef.current.play().catch(() => {})
      }
      setStatus('aktif')
    } catch (err) {
      console.warn('Kamera:', err)
      setGalat(pesanGalatKamera(err))
      setStatus('galat')
    }
  }, [])

  useEffect(() => {
    if (!situs) return
    mulaiKamera()
    return hentikanKamera
  }, [situs, mulaiKamera, hentikanKamera])

  // Setelah "Foto ulang", elemen video dibuat ulang: pasang lagi stream kamera yang masih hidup.
  useEffect(() => {
    const v = videoRef.current
    if (!hasil && v && streamRef.current && v.srcObject !== streamRef.current) {
      v.srcObject = streamRef.current
      v.play().catch(() => {})
    }
  }, [hasil, status])

  useEffect(() => () => fotoGaleri && URL.revokeObjectURL(fotoGaleri), [fotoGaleri])
  useEffect(() => () => hasil && URL.revokeObjectURL(hasil.url), [hasil])

  if (!situs) {
    return (
      <main className="isi">
        <h1>Situs tidak ditemukan</h1>
        <a className="tombol" href="#/">Lihat semua situs</a>
      </main>
    )
  }

  const pilihGaleri = (e) => {
    const file = e.target.files?.[0]
    if (!file) return
    hentikanKamera()
    setFotoGaleri(URL.createObjectURL(file))
    setStatus('galeri')
  }

  const ambil = async () => {
    const kiniEl = status === 'galeri' ? galeriRef.current : videoRef.current
    if (!kiniEl) return
    setSibuk(true)
    setPesan('')
    try {
      const blob = await buatKartu({ situs, fotoLamaEl: fotoLamaRef.current, kiniEl, rasio })
      setHasil({ blob, url: URL.createObjectURL(blob) })
    } catch (err) {
      console.error('Kartu:', err)
      setPesan(
        err?.name === 'SecurityError'
          ? 'Foto lama belum bisa digabung karena dimuat dari server lain. Coba lagi nanti.'
          : 'Gagal membuat kartu. Tunggu kamera siap, lalu coba lagi.',
      )
    } finally {
      setSibuk(false)
    }
  }

  const namaFile = `dulu-kini-${situs.id}.jpg`
  const bisaBagikan =
    hasil && navigator.canShare?.({ files: [new File([hasil.blob], namaFile, { type: 'image/jpeg' })] })

  const bagikan = async () => {
    try {
      await navigator.share({
        files: [new File([hasil.blob], namaFile, { type: 'image/jpeg' })],
        title: `${situs.nama}: Dulu & Kini`,
        text: `${situs.nama}, dulu dan kini. #MedanDuluKini`,
      })
    } catch (err) {
      if (err?.name !== 'AbortError') setPesan('Gagal membagikan. Coba unduh saja.')
    }
  }

  const gayaOverlay =
    mode === 'tumpuk'
      ? { opacity: nilai / 100 }
      : { opacity: 1, clipPath: `inset(0 ${100 - nilai}% 0 0)` }

  return (
    <main className="kamera">
      <div className="kamera-atas">
        <a href={`#/situs/${situs.id}`} aria-label="Kembali">
          ←
        </a>
        <span>{situs.nama}</span>
      </div>

      {hasil ? (
        <section className="hasil">
          <img src={hasil.url} alt={`Kartu Dulu & Kini: ${situs.nama}`} />
          <div className="aksi">
            {bisaBagikan && (
              <button className="tombol tombol-utama" onClick={bagikan}>
                Bagikan
              </button>
            )}
            <a className={`tombol ${bisaBagikan ? '' : 'tombol-utama'}`} href={hasil.url} download={namaFile}>
              Unduh
            </a>
            <button className="tombol" onClick={() => setHasil(null)}>
              Foto ulang
            </button>
          </div>
          {pesan && <p className="pesan">{pesan}</p>}
        </section>
      ) : (
        <>
          <div className="panggung" style={{ aspectRatio: rasio, width: `min(100%, calc(70vh * ${rasio}))` }}>
            {status === 'galeri' ? (
              <img ref={galeriRef} src={fotoGaleri} alt="Foto dari galeri" className="lapis" />
            ) : (
              <video ref={videoRef} className="lapis" playsInline muted autoPlay />
            )}
            {situs.foto && (
              <FotoLama
                situs={situs}
                imgRef={fotoLamaRef}
                className="lapis lapis-lama"
                style={gayaOverlay}
                lebar={1600}
                onLoad={(e) => {
                  const { naturalWidth: w, naturalHeight: h } = e.currentTarget
                  if (w && h) setRasio(w / h)
                }}
              />
            )}
            {mode === 'geser' && situs.foto && <div className="garis-geser" style={{ left: `${nilai}%` }} />}

            {status === 'meminta' && <div className="tirai">Membuka kamera…</div>}
            {status === 'galat' && (
              <div className="tirai">
                <p>{galat}</p>
                <div className="aksi">
                  <button className="tombol" onClick={mulaiKamera}>
                    Coba lagi
                  </button>
                  <label className="tombol tombol-utama">
                    Pilih foto dari galeri
                    <input type="file" accept="image/*" onChange={pilihGaleri} hidden />
                  </label>
                </div>
              </div>
            )}
          </div>

          <div className="kontrol">
            {situs.foto ? (
              <>
                <div className="pilih-mode" role="group" aria-label="Mode perbandingan">
                  <button className={mode === 'tumpuk' ? 'aktif' : ''} onClick={() => setMode('tumpuk')}>
                    Tumpuk
                  </button>
                  <button className={mode === 'geser' ? 'aktif' : ''} onClick={() => setMode('geser')}>
                    Geser
                  </button>
                </div>
                <label className="penggeser">
                  <span>{mode === 'tumpuk' ? 'Transparansi foto lama' : 'Batas dulu / kini'}</span>
                  <input type="range" min="0" max="100" value={nilai} onChange={(e) => setNilai(+e.target.value)} />
                </label>
              </>
            ) : (
              <p className="kecil">Foto lama untuk situs ini belum ada. Anda tetap bisa memotret kondisi sekarang.</p>
            )}
            <p className="kecil">{situs.petunjuk}</p>
            <div className="aksi">
              <button
                className="tombol tombol-utama tombol-rana"
                onClick={ambil}
                disabled={sibuk || !(status === 'aktif' || status === 'galeri')}
              >
                {sibuk ? 'Membuat kartu…' : 'Ambil & buat kartu'}
              </button>
              {status !== 'galat' && (
                <label className="tombol">
                  Dari galeri
                  <input type="file" accept="image/*" onChange={pilihGaleri} hidden />
                </label>
              )}
            </div>
            {pesan && <p className="pesan">{pesan}</p>}
          </div>
        </>
      )}
    </main>
  )
}
