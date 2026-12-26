import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react'
import { cariSitus, teksSitus } from '../data/situs.js'
import FotoLama from '../lib/FotoLama.jsx'
import { ATUR_AWAL, buatKartu, geometriTerlihat, sudahDiatur, fotoKiniSaja } from '../lib/kartu.js'
import { buatGarisTepi } from '../lib/garisTepi.js'
import { useBahasa } from '../lib/bahasa.jsx'
import { DEMO } from '../data/demo.js'

const KUNCI_TIPS = 'mdk-tips-kamera-v1'
const MODE = ['tumpuk', 'geser', 'tepi']

function batasiAtur(a) {
  const jepit = (v, min, maks) => Math.max(min, Math.min(maks, v))
  return { x: jepit(a.x, -1, 1), y: jepit(a.y, -1, 1), s: jepit(a.s, 0.4, 3), r: jepit(a.r, -30, 30) }
}

function kodeGalatKamera(err) {
  if (!window.isSecureContext) return 'https'
  if (!navigator.mediaDevices?.getUserMedia) return 'tidakDidukung'
  switch (err?.name) {
    case 'NotAllowedError':
    case 'SecurityError':
      return 'ditolak'
    case 'NotFoundError':
    case 'OverconstrainedError':
      return 'tidakAda'
    case 'NotReadableError':
      return 'dipakai'
    default:
      return 'umum'
  }
}

function sudahLihatTips() {
  try {
    return localStorage.getItem(KUNCI_TIPS) === '1'
  } catch {
    return true
  }
}

const Ikon = {
  kembali: (
    <svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2.2">
      <path d="M15 5l-7 7 7 7" />
    </svg>
  ),
  grid: (
    <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.8">
      <rect x="3" y="3" width="18" height="18" rx="2" />
      <path d="M9 3v18M15 3v18M3 9h18M3 15h18" />
    </svg>
  ),
  tanya: (
    <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.9">
      <circle cx="12" cy="12" r="9.5" />
      <path d="M9.5 9.3a2.6 2.6 0 0 1 5 .9c0 1.8-2.5 2.2-2.5 3.8" />
      <circle cx="12" cy="17.2" r="0.6" fill="currentColor" />
    </svg>
  ),
  galeri: (
    <svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.9">
      <rect x="3" y="4" width="18" height="16" rx="2" />
      <circle cx="9" cy="10" r="2" />
      <path d="M3 18l5-5 4 4 3-3 6 6" />
    </svg>
  ),
  atur: (
    <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M12 3v18M3 12h18M9 6l3-3 3 3M9 18l3 3 3-3M6 9l-3 3 3 3M18 9l3 3-3 3" />
    </svg>
  ),
  atas: (
    <svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2.2">
      <path d="M6 15l6-6 6 6" />
    </svg>
  ),
  bawah: (
    <svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2.2">
      <path d="M6 9l6 6 6-6" />
    </svg>
  ),
}

function Tips({ onTutup }) {
  const { t } = useBahasa()
  const tombolRef = useRef(null)
  useEffect(() => {
    tombolRef.current?.focus()
    const esc = (e) => e.key === 'Escape' && onTutup()
    window.addEventListener('keydown', esc)
    return () => window.removeEventListener('keydown', esc)
  }, [onTutup])
  return (
    <div className="lembar-latar" onClick={onTutup}>
      <div
        className="lembar"
        role="dialog"
        aria-modal="true"
        aria-labelledby="tips-judul"
        onClick={(e) => e.stopPropagation()}
      >
        <h2 id="tips-judul">{t('kamera.tips.judul')}</h2>
        <ol className="tips">
          {[1, 2, 3].map((n) => (
            <li key={n}>
              <span className="langkah-nomor">{n}</span>
              <span>{t(`kamera.tips.${n}`)}</span>
            </li>
          ))}
        </ol>
        <button ref={tombolRef} type="button" className="tombol tombol-utama tombol-penuh" onClick={onTutup}>
          {t('kamera.tips.ok')}
        </button>
      </div>
    </div>
  )
}

export default function Kamera({ id, demo: mintaDemo = false }) {
  const { t, bahasa } = useBahasa()
  const asli = cariSitus(id)
  // Mode demo: foto uji lapangan menggantikan kamera, untuk mencoba tanpa berada di lokasi.
  const demo = mintaDemo && DEMO[id] ? DEMO[id] : null
  const situs = teksSitus(asli, bahasa)

  const videoRef = useRef(null)
  const fotoLamaRef = useRef(null)
  const galeriRef = useRef(null)
  const streamRef = useRef(null)
  const areaRef = useRef(null)
  const bingkaiRef = useRef(null)

  const [status, setStatus] = useState('meminta') // meminta | aktif | galat | galeri
  const [kodeGalat, setKodeGalat] = useState('')
  const [mode, setMode] = useState('tumpuk')
  const [nilaiMode, setNilaiMode] = useState({ tumpuk: 50, geser: 50, tepi: 90 })
  const [grid, setGrid] = useState(false)
  const [panelTerbuka, setPanelTerbuka] = useState(true)
  const [rasio, setRasio] = useState(4 / 3)
  const [area, setArea] = useState({ w: 0, h: 0 })
  const [ukuranGaleri, setUkuranGaleri] = useState(null) // ukuran asli foto galeri/demo
  const [fotoSiap, setFotoSiap] = useState(false)
  const [tepi, setTepi] = useState({ url: '', gagal: false })
  const [fotoGaleri, setFotoGaleri] = useState(null) // object URL
  const [hasil, setHasil] = useState(null) // { url, blob, kini?: { url, blob } }
  const [sibuk, setSibuk] = useState(false)
  const [pesan, setPesan] = useState('')
  const [tips, setTips] = useState(() => !sudahLihatTips())
  const [atur, setAtur] = useState(ATUR_AWAL) // posisi foto lama: geser x/y (bagian bingkai), skala, putaran (derajat)
  const [modeAtur, setModeAtur] = useState(false)
  const aturRef = useRef(atur)
  aturRef.current = atur
  const penunjuk = useRef(new Map())
  const awalGerak = useRef(null)

  const nilai = nilaiMode[mode]
  const setNilai = (v) => setNilaiMode((m) => ({ ...m, [mode]: Math.max(0, Math.min(100, v)) }))

  const hentikanKamera = useCallback(() => {
    streamRef.current?.getTracks().forEach((tr) => tr.stop())
    streamRef.current = null
  }, [])

  const mulaiKamera = useCallback(async () => {
    setStatus('meminta')
    setKodeGalat('')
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
      setKodeGalat(kodeGalatKamera(err))
      setStatus('galat')
    }
  }, [])

  useEffect(() => {
    if (!asli) return
    if (demo) {
      setFotoGaleri(demo.src)
      setStatus('galeri')
      return
    }
    mulaiKamera()
    return hentikanKamera
  }, [asli, demo, mulaiKamera, hentikanKamera])

  // Pasang lagi stream ke elemen video bila elemennya dibuat ulang.
  useEffect(() => {
    const v = videoRef.current
    if (v && streamRef.current && v.srcObject !== streamRef.current) {
      v.srcObject = streamRef.current
      v.play().catch(() => {})
    }
  }, [hasil, status])

  useEffect(() => () => fotoGaleri?.startsWith('blob:') && URL.revokeObjectURL(fotoGaleri), [fotoGaleri])
  useEffect(() => setUkuranGaleri(null), [fotoGaleri])
  useEffect(
    () => () => {
      if (!hasil) return
      URL.revokeObjectURL(hasil.url)
      if (hasil.kini) URL.revokeObjectURL(hasil.kini.url)
    },
    [hasil],
  )

  // Ukuran ruang untuk bingkai (di antara bilah atas dan panel bawah).
  useLayoutEffect(() => {
    const el = areaRef.current
    if (!el) return
    // clientWidth/Height termasuk padding; bingkai harus muat di dalam area isi.
    const ukur = () => {
      const g = getComputedStyle(el)
      setArea({
        w: el.clientWidth - parseFloat(g.paddingLeft) - parseFloat(g.paddingRight),
        h: el.clientHeight - parseFloat(g.paddingTop) - parseFloat(g.paddingBottom),
      })
    }
    ukur()
    const ro = new ResizeObserver(ukur)
    ro.observe(el)
    return () => ro.disconnect()
  }, [hasil])

  // Garis tepi dihitung sekali, saat mode "Garis tepi" pertama kali dipilih.
  useEffect(() => {
    if (mode !== 'tepi' || tepi.url || tepi.gagal || !fotoSiap || !fotoLamaRef.current) return
    try {
      setTepi({ url: buatGarisTepi(fotoLamaRef.current, { lebarMaks: 1000, ambang: 0.88 }), gagal: false })
    } catch (err) {
      console.warn('Garis tepi:', err)
      setTepi({ url: '', gagal: true })
    }
  }, [mode, fotoSiap, tepi])

  const tutupTips = useCallback(() => {
    setTips(false)
    try {
      localStorage.setItem(KUNCI_TIPS, '1')
    } catch {}
  }, [])

  if (!situs) {
    return (
      <main className="isi">
        <h1>{t('situs.tidakDitemukan')}</h1>
        <a className="tombol" href="#/">
          {t('situs.lihatSemua')}
        </a>
      </main>
    )
  }

  const pilihGaleri = (e) => {
    const file = e.target.files?.[0]
    e.target.value = ''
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
      const kotak = bingkaiRef.current?.getBoundingClientRect()
      const geometriKini = kotak ? geometriTerlihat(kiniEl, kotak) : null
      // Foto kini mentah diambil dulu, sebelum kartu, dari bingkai yang sama.
      const kiniBlob = await fotoKiniSaja(kiniEl).catch((err) => {
        console.warn('Foto kini:', err)
        return null
      })
      const blob = await buatKartu({
        situs,
        t,
        bahasa,
        fotoLamaEl: fotoLamaRef.current,
        kiniEl,
        rasio,
        geometriKini,
        atur,
        tanggalKini: demo ? new Date(`${demo.tanggal}T12:00:00`) : undefined,
        catatanKini: demo ? t('demo.kartu') : undefined,
      })
      setHasil({ blob, url: URL.createObjectURL(blob), kini: kiniBlob && { blob: kiniBlob, url: URL.createObjectURL(kiniBlob) } })
    } catch (err) {
      console.error('Kartu:', err)
      setPesan(err?.name === 'SecurityError' ? t('kamera.gagalCors') : t('kamera.gagalKartu'))
      setPanelTerbuka(true)
    } finally {
      setSibuk(false)
    }
  }

  const namaFile = `dulu-kini-${situs.id}.jpg`
  const hariIni = new Date()
  const tanggal = [hariIni.getFullYear(), hariIni.getMonth() + 1, hariIni.getDate()].map((n) => String(n).padStart(2, '0')).join('-')
  const namaFileKini = `medan-dulu-kini_${situs.id}_${tanggal}_kini.jpg`
  const bisaBagikan =
    hasil && navigator.canShare?.({ files: [new File([hasil.blob], namaFile, { type: 'image/jpeg' })] })

  const bagikan = async () => {
    try {
      await navigator.share({
        files: [new File([hasil.blob], namaFile, { type: 'image/jpeg' })],
        title: t('hasil.judulBagikan', { nama: situs.nama }),
        text: t('hasil.teksBagikan', { nama: situs.nama }),
      })
    } catch (err) {
      if (err?.name !== 'AbortError') setPesan(t('hasil.gagalBagikan'))
    }
  }

  const siap = status === 'aktif' || status === 'galeri'
  const lebarBingkai = Math.max(0, Math.min(area.w, area.h * rasio))
  const tinggiBingkai = lebarBingkai / rasio

  // Foto galeri/demo: skala "cover" terhadap bingkai, dipusatkan di bingkai. Bagian foto di luar bingkai
  // tetap terlihat (diredupkan bayangan bingkai), jadi foto tampil utuh dan tidak ter-zoom di layar lebar.
  let gayaGaleri
  if (status === 'galeri' && ukuranGaleri?.w && lebarBingkai > 0 && areaRef.current) {
    const sk = Math.max(lebarBingkai / ukuranGaleri.w, tinggiBingkai / ukuranGaleri.h)
    const a = areaRef.current
    gayaGaleri = {
      width: ukuranGaleri.w * sk,
      height: ukuranGaleri.h * sk,
      left: a.offsetLeft + a.offsetWidth / 2,
      top: a.offsetTop + a.offsetHeight / 2,
    }
  }

  const gayaFotoLama = mode === 'tumpuk' ? { opacity: nilai / 100 } : mode === 'geser' ? { opacity: 1 } : { opacity: 0 }
  // Potongan "Geser" dipasang di wadah yang tidak ikut diatur, supaya batasnya tetap tegak di bingkai.
  const gayaPotong = mode === 'geser' ? { clipPath: `inset(0 ${100 - nilai}% 0 0)` } : undefined
  const gayaAtur = { transform: `translate(${atur.x * 100}%, ${atur.y * 100}%) rotate(${atur.r}deg) scale(${atur.s})` }
  const diatur = sudahDiatur(atur)

  // Gerakan "Atur foto lama": satu jari menggeser, dua jari memperbesar dan memutar.
  const catatAwalGerak = () => {
    awalGerak.current = { atur: aturRef.current, titik: [...penunjuk.current.values()] }
  }
  const aturMulai = (e) => {
    try {
      e.currentTarget.setPointerCapture(e.pointerId)
    } catch {}
    penunjuk.current.set(e.pointerId, { x: e.clientX, y: e.clientY })
    catatAwalGerak()
  }
  const aturGerak = (e) => {
    if (!penunjuk.current.has(e.pointerId)) return
    penunjuk.current.set(e.pointerId, { x: e.clientX, y: e.clientY })
    const awal = awalGerak.current
    const kotak = bingkaiRef.current?.getBoundingClientRect()
    if (!awal || !kotak) return
    const kini = [...penunjuk.current.values()]
    if (kini.length === 1 && awal.titik.length === 1) {
      setAtur(
        batasiAtur({
          ...awal.atur,
          x: awal.atur.x + (kini[0].x - awal.titik[0].x) / kotak.width,
          y: awal.atur.y + (kini[0].y - awal.titik[0].y) / kotak.height,
        }),
      )
    } else if (kini.length >= 2 && awal.titik.length >= 2) {
      const [p0, p1] = kini
      const [q0, q1] = awal.titik
      const jarak = Math.hypot(p1.x - p0.x, p1.y - p0.y)
      const jarak0 = Math.hypot(q1.x - q0.x, q1.y - q0.y) || 1
      const sudut = Math.atan2(p1.y - p0.y, p1.x - p0.x) - Math.atan2(q1.y - q0.y, q1.x - q0.x)
      setAtur(
        batasiAtur({
          x: awal.atur.x + ((p0.x + p1.x) / 2 - (q0.x + q1.x) / 2) / kotak.width,
          y: awal.atur.y + ((p0.y + p1.y) / 2 - (q0.y + q1.y) / 2) / kotak.height,
          s: (awal.atur.s * jarak) / jarak0,
          r: awal.atur.r + (sudut * 180) / Math.PI,
        }),
      )
    }
  }
  const aturSelesai = (e) => {
    penunjuk.current.delete(e.pointerId)
    catatAwalGerak()
  }

  const geserDariPointer = (e) => {
    const r = bingkaiRef.current?.getBoundingClientRect()
    if (r) setNilai(((e.clientX - r.left) / r.width) * 100)
  }

  const pegangan = modeAtur
    ? { onPointerDown: aturMulai, onPointerMove: aturGerak, onPointerUp: aturSelesai, onPointerCancel: aturSelesai }
    : mode === 'geser'
      ? {
          onPointerDown: (e) => {
            e.currentTarget.setPointerCapture(e.pointerId)
            geserDariPointer(e)
          },
          onPointerMove: (e) => e.buttons && geserDariPointer(e),
        }
      : {}

  const labelPenggeser =
    mode === 'tumpuk' ? t('kamera.transparansi') : mode === 'geser' ? t('kamera.batas') : t('kamera.ketebalan')

  return (
    <main className="kamera">
      {status === 'galeri' ? (
        // Foto galeri/demo diskalakan terhadap BINGKAI, bukan layar penuh (lihat gayaGaleri):
        // dulu object-fit: cover ke layar laptop membuat foto tampak ter-zoom, bingkai hanya memuat ±40% foto.
        <img
          ref={galeriRef}
          src={fotoGaleri}
          alt=""
          className={gayaGaleri ? 'galeri-pas' : 'kamera-latar'}
          style={gayaGaleri}
          onLoad={(e) => setUkuranGaleri({ w: e.currentTarget.naturalWidth, h: e.currentTarget.naturalHeight })}
        />
      ) : (
        <video ref={videoRef} className="kamera-latar" playsInline muted autoPlay />
      )}

      <div className="kamera-atas">
        <a className="ikon-tombol" href={demo ? '#/demo' : `#/situs/${situs.id}`} aria-label={t('kamera.kembali')}>
          {Ikon.kembali}
        </a>
        <span className="kamera-judul">{situs.nama}</span>
        {siap && !hasil && (
          <button
            type="button"
            className={`ikon-tombol ${grid ? 'aktif' : ''}`}
            aria-pressed={grid}
            aria-label={t('kamera.grid')}
            onClick={() => setGrid((g) => !g)}
          >
            {Ikon.grid}
          </button>
        )}
        <button type="button" className="ikon-tombol" aria-label={t('kamera.petunjuk')} onClick={() => setTips(true)}>
          {Ikon.tanya}
        </button>
      </div>

      {demo && (
        <p className="demo-pita" role="status">
          <span>{t('demo.label')}</span>
          <a href={`#/kamera/${situs.id}`}>{t('demo.lokasi')}</a>
        </p>
      )}

      {hasil ? (
        <section className="hasil">
          <img src={hasil.url} alt={t('hasil.alt', { nama: situs.nama })} />
          <div className="aksi">
            {bisaBagikan && (
              <button type="button" className="tombol tombol-utama" onClick={bagikan}>
                {t('hasil.bagikan')}
              </button>
            )}
            <a className={`tombol ${bisaBagikan ? '' : 'tombol-utama'}`} href={hasil.url} download={namaFile}>
              {t('hasil.unduh')}
            </a>
            {hasil.kini && (
              <a className="tombol tombol-kini" href={hasil.kini.url} download={namaFileKini}>
                {t('hasil.unduhKini')}
              </a>
            )}
            <button type="button" className="tombol" onClick={() => setHasil(null)}>
              {t('hasil.ulang')}
            </button>
          </div>
          {pesan && (
            <p className="pesan" role="alert">
              {pesan}
            </p>
          )}
        </section>
      ) : (
        <>
          <div className="bingkai-area" ref={areaRef}>
            {situs.foto && (
              <div
                ref={bingkaiRef}
                className={`bingkai mode-${mode} ${modeAtur ? 'sedang-atur' : ''} ${siap ? '' : 'tersembunyi'}`}
                style={{ width: lebarBingkai, height: tinggiBingkai }}
                {...pegangan}
              >
                <div className="lapis lapis-potong" style={gayaPotong}>
                  <div className="lapis lapis-atur" style={gayaAtur}>
                    <FotoLama
                      situs={situs}
                      imgRef={fotoLamaRef}
                      className="lapis lapis-lama"
                      style={gayaFotoLama}
                      lebar={1600}
                      onLoad={(e) => {
                        const { naturalWidth: w, naturalHeight: h } = e.currentTarget
                        if (w && h) setRasio(w / h)
                        setFotoSiap(true)
                      }}
                    />
                    {mode === 'tepi' && tepi.url && (
                      <img src={tepi.url} alt="" className="lapis lapis-tepi" style={{ opacity: nilai / 100 }} />
                    )}
                  </div>
                </div>
                {mode === 'geser' && <div className="garis-geser" style={{ left: `${nilai}%` }} />}
                {grid && <div className="grid-3" aria-hidden="true" />}
              </div>
            )}

            {status === 'meminta' && (
              <p className="kamera-status" role="status">
                <span className="pemutar" aria-hidden="true" /> {t('kamera.membuka')}
              </p>
            )}

            {status === 'galat' && (
              <div className="kartu-galat" role="alert">
                <p className="kartu-galat-judul">{t(`kamera.galat.${kodeGalat}`)}</p>
                {kodeGalat === 'ditolak' && <p>{t('kamera.galat.ditolakLangkah')}</p>}
                <div className="aksi">
                  {kodeGalat !== 'https' && kodeGalat !== 'tidakDidukung' && (
                    <button type="button" className="tombol" onClick={mulaiKamera}>
                      {t('kamera.cobaLagi')}
                    </button>
                  )}
                  <label className="tombol tombol-utama">
                    {t('kamera.pilihGaleri')}
                    <input type="file" accept="image/*" onChange={pilihGaleri} hidden />
                  </label>
                </div>
              </div>
            )}
          </div>

          {siap && (
            <div className="panel">
              <div id="panel-isi" className="panel-isi" hidden={!panelTerbuka}>
                {situs.foto && modeAtur ? (
                  <div className="panel-atur" role="group" aria-label={t('kamera.atur')}>
                    <p className="panel-atur-judul">
                      {Ikon.atur} {t('kamera.atur')}
                    </p>
                    <p className="panel-petunjuk">{t('kamera.atur.isi')}</p>
                    <label className="penggeser">
                      <span>
                        {t('kamera.atur.ukuran')}: {Math.round(atur.s * 100)}%
                      </span>
                      <input
                        type="range"
                        min="40"
                        max="300"
                        value={Math.round(atur.s * 100)}
                        onChange={(e) => setAtur((a) => batasiAtur({ ...a, s: +e.target.value / 100 }))}
                      />
                    </label>
                    <label className="penggeser">
                      <span>
                        {t('kamera.atur.putaran')}: {atur.r.toFixed(1)}°
                      </span>
                      <input
                        type="range"
                        min="-30"
                        max="30"
                        step="0.5"
                        value={atur.r}
                        onChange={(e) => setAtur((a) => batasiAtur({ ...a, r: +e.target.value }))}
                      />
                    </label>
                    <div className="aksi aksi-rapat">
                      <button type="button" className="tombol" onClick={() => setAtur(ATUR_AWAL)} disabled={!diatur}>
                        {t('kamera.atur.kembalikan')}
                      </button>
                      <button type="button" className="tombol tombol-utama" onClick={() => setModeAtur(false)}>
                        {t('kamera.atur.selesai')}
                      </button>
                    </div>
                  </div>
                ) : situs.foto ? (
                  <>
                    <div className="pilih-mode" role="radiogroup" aria-label={t('kamera.mode')}>
                      {MODE.map((m) => (
                        <button
                          key={m}
                          type="button"
                          role="radio"
                          aria-checked={mode === m}
                          className={mode === m ? 'aktif' : ''}
                          disabled={m === 'tepi' && tepi.gagal}
                          onClick={() => setMode(m)}
                        >
                          {t(`kamera.mode.${m}`)}
                        </button>
                      ))}
                    </div>
                    <label className="penggeser">
                      <span>{labelPenggeser}</span>
                      <input type="range" min="0" max="100" value={Math.round(nilai)} onChange={(e) => setNilai(+e.target.value)} />
                    </label>
                    <button
                      type="button"
                      className={`tombol-atur ${diatur ? 'diatur' : ''}`}
                      onClick={() => {
                        setModeAtur(true)
                        setPanelTerbuka(true)
                      }}
                    >
                      {Ikon.atur} {diatur ? t('kamera.atur.diatur') : t('kamera.atur')}
                    </button>
                  </>
                ) : (
                  <p className="kecil">{t('kamera.tanpaFoto')}</p>
                )}
                {!modeAtur && situs.titikDiJalan && (
                  <p className="panel-aman">
                    <span aria-hidden="true">⚠</span> {t('aman.singkat')}
                  </p>
                )}
                {!modeAtur && <p className="panel-petunjuk">{situs.petunjuk}</p>}
                {pesan && (
                  <p className="pesan" role="alert">
                    {pesan}
                  </p>
                )}
              </div>

              <div className="baris-rana">
                <label className="ikon-tombol bulat" aria-label={t('kamera.galeri')} title={t('kamera.galeri')}>
                  {Ikon.galeri}
                  <input type="file" accept="image/*" onChange={pilihGaleri} hidden />
                </label>
                <button
                  type="button"
                  className={`rana ${sibuk ? 'sibuk' : ''}`}
                  onClick={ambil}
                  disabled={sibuk}
                  aria-label={sibuk ? t('kamera.membuatKartu') : t('kamera.ambil')}
                >
                  <span className="rana-isi" />
                </button>
                <button
                  type="button"
                  className="ikon-tombol bulat"
                  aria-expanded={panelTerbuka}
                  aria-controls="panel-isi"
                  aria-label={panelTerbuka ? t('kamera.sembunyikan') : t('kamera.tampilkan')}
                  title={panelTerbuka ? t('kamera.sembunyikan') : t('kamera.tampilkan')}
                  onClick={() => setPanelTerbuka((b) => !b)}
                >
                  {panelTerbuka ? Ikon.bawah : Ikon.atas}
                </button>
              </div>
            </div>
          )}
        </>
      )}

      {tips && <Tips onTutup={tutupTips} />}
    </main>
  )
}
