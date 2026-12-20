// Membuat kartu "Dulu & Kini" (JPEG) dari foto lama + bingkai kamera / foto galeri.
// Semua diproses di perangkat; tidak ada yang diunggah ke server.

const HURUF_JUDUL = '"Fraunces", Georgia, serif'
const HURUF_ISI = 'system-ui, -apple-system, "Segoe UI", Roboto, sans-serif'

export function ukuranSumber(el) {
  if (el instanceof HTMLVideoElement) return { w: el.videoWidth, h: el.videoHeight }
  return { w: el.naturalWidth, h: el.naturalHeight }
}

/**
 * Bagian sumber (dalam piksel asli video/gambar) yang tampak di dalam kotak `kotak` di layar,
 * untuk elemen yang ditampilkan dengan object-fit: cover. Dengan ini kartu memuat persis
 * apa yang pengguna lihat di dalam bingkai, bukan potongan tengah yang ditebak.
 */
export function potonganTerlihat(el, kotak) {
  const { w: sw, h: sh } = ukuranSumber(el)
  const r = el.getBoundingClientRect()
  if (!sw || !sh || !r.width || !r.height) return null
  const s = Math.max(r.width / sw, r.height / sh)
  const kiri = r.left + (r.width - sw * s) / 2
  const atas = r.top + (r.height - sh * s) / 2
  let x = (kotak.left - kiri) / s
  let y = (kotak.top - atas) / s
  let w = kotak.width / s
  let h = kotak.height / s
  x = Math.max(0, x)
  y = Math.max(0, y)
  w = Math.min(sw - x, w)
  h = Math.min(sh - y, h)
  return w > 0 && h > 0 ? { x, y, w, h } : null
}

// Gambar sumber ke kotak tujuan dengan mode "cover" (dipotong tengah).
function gambarCover(ctx, el, x, y, w, h, potong) {
  if (potong) {
    // Potongan dari layar mungkin sedikit beda rasio karena pembulatan: tetap isi penuh panel.
    const skala = Math.max(w / potong.w, h / potong.h)
    const cw = w / skala
    const ch = h / skala
    ctx.drawImage(el, potong.x + (potong.w - cw) / 2, potong.y + (potong.h - ch) / 2, cw, ch, x, y, w, h)
    return
  }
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
 * @param {{x,y,w,h}} [p.potongKini] bagian kamera yang tampak di bingkai (lihat potonganTerlihat)
 */
export async function buatKartu({ situs, t, bahasa, fotoLamaEl, kiniEl, rasio, potongKini }) {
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
  gambarCover(ctx, kiniEl, xKanan, atas, panelW, panelH, potongKini)

  const label = (teks, x) => {
    ctx.font = `700 26px ${HURUF_ISI}`
    const lebar = ctx.measureText(teks).width + 32
    ctx.fillStyle = 'rgba(43,33,24,0.85)'
    ctx.fillRect(x + 16, atas + 16, lebar, 52)
    tulis(ctx, teks, x + 32, atas + 52, { ukuran: 26, tebal: true })
  }
  label(`${t('kartu.dulu')}${situs.tahunSingkat ? ' · ' + situs.tahunSingkat : ''}`, xKiri)
  const hariIni = new Date().toLocaleDateString(bahasa === 'en' ? 'en-GB' : 'id-ID', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  })
  label(`${t('kartu.kini')} · ${hariIni}`, xKanan)

  const kredit = situs.foto
    ? `${t('kartu.fotoLama')}: ${situs.foto.pembuat} / ${situs.foto.koleksi} (${situs.foto.lisensi.nama})`
    : `${t('kartu.fotoLama')}: ${t('foto.belumAda')}`
  tulis(ctx, kredit, pad, atas + panelH + 50, { ukuran: 24, warna: '#d9ccb4' })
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
