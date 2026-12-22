// Membuat kartu "Dulu & Kini" (JPEG) dari foto lama + bingkai kamera / foto galeri.
// Semua diproses di perangkat; tidak ada yang diunggah ke server.

const HURUF_JUDUL = '"Fraunces", Georgia, serif'
const HURUF_ISI = 'system-ui, -apple-system, "Segoe UI", Roboto, sans-serif'

export function ukuranSumber(el) {
  if (el instanceof HTMLVideoElement) return { w: el.videoWidth, h: el.videoHeight }
  return { w: el.naturalWidth, h: el.naturalHeight }
}

/**
 * Foto kini apa adanya (bingkai kamera atau foto galeri), resolusi penuh sumbernya, tanpa foto lama.
 * Digambar ulang lewat kanvas, jadi metadata seperti lokasi GPS dari foto galeri ikut terbuang.
 * Ditambahkan setelah uji lapangan 21 Des 2026: mahasiswa hanya mengunduh kartu, foto aslinya hilang.
 */
export function fotoKiniSaja(el) {
  const { w, h } = ukuranSumber(el)
  if (!w || !h) return Promise.reject(new Error('Sumber foto belum siap'))
  const c = document.createElement('canvas')
  c.width = w
  c.height = h
  c.getContext('2d').drawImage(el, 0, 0, w, h)
  return new Promise((resolve, reject) =>
    c.toBlob((b) => (b ? resolve(b) : reject(new Error('Gagal membuat gambar'))), 'image/jpeg', 0.92),
  )
}

/**
 * Letak elemen kamera/galeri (object-fit: cover) relatif terhadap bingkai di layar, dalam piksel layar.
 * Dipakai untuk menggambar panel KINI persis seperti yang terlihat di bingkai, termasuk saat foto lama
 * digeser, diperbesar, atau diputar dengan "Atur foto lama".
 */
export function geometriTerlihat(el, kotak) {
  const { w: sw, h: sh } = ukuranSumber(el)
  const r = el.getBoundingClientRect()
  if (!sw || !sh || !r.width || !r.height || !kotak?.width) return null
  const s = Math.max(r.width / sw, r.height / sh)
  return {
    fw: kotak.width,
    fh: kotak.height,
    x: r.left + (r.width - sw * s) / 2 - kotak.left,
    y: r.top + (r.height - sh * s) / 2 - kotak.top,
    w: sw * s,
    h: sh * s,
  }
}

export const ATUR_AWAL = { x: 0, y: 0, s: 1, r: 0 }
export function sudahDiatur(a) {
  return Math.abs(a.x) > 0.002 || Math.abs(a.y) > 0.002 || Math.abs(a.s - 1) > 0.005 || Math.abs(a.r) > 0.2
}

// Panel KINI: bagian kamera yang berada di bawah foto lama (setelah diatur), dipetakan ke panel.
// Foto lama di layar: titik u di bingkai tampil di f = pusat + T + s·R(r)·(u - pusat).
// Di sini dibalik: panel menampilkan kamera di f untuk setiap u, jadi kedua panel kartu sejajar.
function gambarKini(ctx, el, X, Y, W, H, g, atur) {
  ctx.save()
  ctx.beginPath()
  ctx.rect(X, Y, W, H)
  ctx.clip()
  ctx.fillStyle = '#120e0a'
  ctx.fillRect(X, Y, W, H)
  if (!g) {
    gambarCover(ctx, el, X, Y, W, H)
  } else {
    const a = atur || ATUR_AWAL
    ctx.translate(X + W / 2, Y + H / 2)
    ctx.scale(W / g.fw, H / g.fh)
    ctx.scale(1 / a.s, 1 / a.s)
    ctx.rotate((-a.r * Math.PI) / 180)
    ctx.translate(-a.x * g.fw, -a.y * g.fh)
    ctx.translate(-g.fw / 2, -g.fh / 2)
    ctx.drawImage(el, g.x, g.y, g.w, g.h)
  }
  ctx.restore()
}

// Gambar sumber ke kotak tujuan dengan mode "cover" (dipotong tengah).
function gambarCover(ctx, el, x, y, w, h) {
  const { w: sw, h: sh } = ukuranSumber(el)
  if (!sw || !sh) throw new Error('Gambar belum siap')
  const skala = Math.max(w / sw, h / sh)
  const cw = w / skala
  const ch = h / skala
  ctx.drawImage(el, (sw - cw) / 2, (sh - ch) / 2, cw, ch, x, y, w, h)
}

function tulis(ctx, teks, x, y, { ukuran = 28, tebal = false, warna = '#f3ead9', rata = 'left', huruf = HURUF_ISI } = {}) {
  ctx.fillStyle = warna
  ctx.textAlign = rata
  ctx.textBaseline = 'alphabetic'
  ctx.font = `${tebal ? '700 ' : ''}${ukuran}px ${huruf}`
  ctx.fillText(teks, x, y)
}

/**
 * @param {object} p
 * @param {object} p.situs       situs yang sudah lewat teksSitus() (bahasa pilihan)
 * @param {Function} p.t         penerjemah dari useBahasa()
 * @param {string} p.bahasa      'id' | 'en'
 * @param {HTMLImageElement} p.fotoLamaEl
 * @param {HTMLVideoElement|HTMLImageElement} p.kiniEl
 * @param {number} p.rasio       rasio lebar/tinggi foto lama
 * @param {object} [p.geometriKini] letak kamera terhadap bingkai (lihat geometriTerlihat)
 * @param {{x,y,s,r}} [p.atur] posisi foto lama dari "Atur foto lama"
 * @param {Date} [p.tanggalKini] tanggal foto kini (mode demo: tanggal uji lapangan); bawaan hari ini
 * @param {string} [p.catatanKini] catatan kecil di kanan bawah (mis. mode demo)
 */
export async function buatKartu({ situs, t, bahasa, fotoLamaEl, kiniEl, rasio, geometriKini, atur, tanggalKini, catatanKini }) {
  // Pastikan huruf judul sudah dimuat sebelum digambar di kanvas.
  try {
    await document.fonts?.load(`700 40px ${HURUF_JUDUL}`)
  } catch {}

  const panelW = 900
  const panelH = Math.round(panelW / rasio)
  const pad = 40
  const atas = 140
  const bawah = 110
  const W = pad * 3 + panelW * 2
  const H = atas + panelH + bawah

  const c = document.createElement('canvas')
  c.width = W
  c.height = H
  const ctx = c.getContext('2d')
  ctx.fillStyle = '#2b2118'
  ctx.fillRect(0, 0, W, H)

  tulis(ctx, t('kartu.judul'), pad, 58, { ukuran: 28, tebal: true, warna: '#c8a26b' })
  tulis(ctx, situs.nama, pad, 112, { ukuran: 46, tebal: true, huruf: HURUF_JUDUL })

  const xKiri = pad
  const xKanan = pad * 2 + panelW
  // Panel DULU
  if (fotoLamaEl && ukuranSumber(fotoLamaEl).w) {
    gambarCover(ctx, fotoLamaEl, xKiri, atas, panelW, panelH)
  } else {
    ctx.fillStyle = '#4a3b2c'
    ctx.fillRect(xKiri, atas, panelW, panelH)
    tulis(ctx, t('foto.dicari'), xKiri + panelW / 2, atas + panelH / 2, { ukuran: 32, rata: 'center' })
  }
  // Panel KINI
  gambarKini(ctx, kiniEl, xKanan, atas, panelW, panelH, geometriKini, atur)

  const label = (teks, x) => {
    ctx.font = `700 26px ${HURUF_ISI}`
    const lebar = ctx.measureText(teks).width + 32
    ctx.fillStyle = 'rgba(43,33,24,0.85)'
    ctx.fillRect(x + 16, atas + 16, lebar, 52)
    tulis(ctx, teks, x + 32, atas + 52, { ukuran: 26, tebal: true })
  }
  label(`${t('kartu.dulu')}${situs.tahunSingkat ? ' · ' + situs.tahunSingkat : ''}`, xKiri)
  const hariIni = (tanggalKini || new Date()).toLocaleDateString(bahasa === 'en' ? 'en-GB' : 'id-ID', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  })
  label(`${t('kartu.kini')} · ${hariIni}`, xKanan)

  const kredit = situs.foto
    ? `${t('kartu.fotoLama')}: ${situs.foto.pembuat} / ${situs.foto.koleksi} (${situs.foto.lisensi.nama})`
    : `${t('kartu.fotoLama')}: ${t('foto.belumAda')}`
  tulis(ctx, kredit, pad, atas + panelH + 50, { ukuran: 24, warna: '#d9ccb4' })
  // Label jujur: foto lama digeser/diperbesar karena titik asli tidak bisa (atau tidak aman) didatangi.
  if (atur && sudahDiatur(atur)) {
    tulis(ctx, t('kartu.diatur'), W - pad, atas + panelH + 50, { ukuran: 22, warna: '#c8a26b', rata: 'right' })
  }
  if (catatanKini) {
    tulis(ctx, catatanKini, W - pad, atas + panelH + 86, { ukuran: 22, warna: '#c8a26b', rata: 'right' })
  }
  tulis(ctx, `${situs.namaKini} · #MedanDuluKini`, pad, atas + panelH + 86, { ukuran: 24, warna: '#d9ccb4' })

  return new Promise((resolve, reject) => {
    try {
      c.toBlob((b) => (b ? resolve(b) : reject(new Error('Gagal membuat gambar'))), 'image/jpeg', 0.9)
    } catch (err) {
      // SecurityError: foto lama dari server lain tanpa izin CORS
      reject(err)
    }
  })
}
