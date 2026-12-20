// Membuat kartu "Dulu & Kini" (JPEG) dari foto lama + bingkai kamera / foto galeri.
// Semua diproses di perangkat; tidak ada yang diunggah ke server.

function ukuranSumber(el) {
  if (el instanceof HTMLVideoElement) return { w: el.videoWidth, h: el.videoHeight }
  return { w: el.naturalWidth, h: el.naturalHeight }
}

// Gambar sumber ke kotak tujuan dengan mode "cover" (dipotong tengah), sama seperti tampilan di layar.
function gambarCover(ctx, el, x, y, w, h) {
  const { w: sw, h: sh } = ukuranSumber(el)
  if (!sw || !sh) throw new Error('Gambar belum siap')
  const skala = Math.max(w / sw, h / sh)
  const cw = w / skala
  const ch = h / skala
  ctx.drawImage(el, (sw - cw) / 2, (sh - ch) / 2, cw, ch, x, y, w, h)
}

function tulis(ctx, teks, x, y, { ukuran = 28, tebal = false, warna = '#f3ead9', rata = 'left' } = {}) {
  ctx.fillStyle = warna
  ctx.textAlign = rata
  ctx.textBaseline = 'alphabetic'
  ctx.font = `${tebal ? '700 ' : ''}${ukuran}px system-ui, -apple-system, "Segoe UI", Roboto, sans-serif`
  ctx.fillText(teks, x, y)
}

export async function buatKartu({ situs, fotoLamaEl, kiniEl, rasio }) {
  const panelW = 900
  const panelH = Math.round(panelW / rasio)
  const pad = 40
  const atas = 130
  const bawah = 110
  const W = pad * 3 + panelW * 2
  const H = atas + panelH + bawah

  const c = document.createElement('canvas')
  c.width = W
  c.height = H
  const ctx = c.getContext('2d')
  ctx.fillStyle = '#2b2118'
  ctx.fillRect(0, 0, W, H)

  tulis(ctx, 'MEDAN DULU & KINI', pad, 58, { ukuran: 30, tebal: true, warna: '#c8a26b' })
  tulis(ctx, situs.nama, pad, 104, { ukuran: 40, tebal: true })

  const xKiri = pad
  const xKanan = pad * 2 + panelW
  // Panel DULU
  if (fotoLamaEl && ukuranSumber(fotoLamaEl).w) {
    gambarCover(ctx, fotoLamaEl, xKiri, atas, panelW, panelH)
  } else {
    ctx.fillStyle = '#4a3b2c'
    ctx.fillRect(xKiri, atas, panelW, panelH)
    tulis(ctx, 'Foto lama sedang dicari', xKiri + panelW / 2, atas + panelH / 2, { ukuran: 32, rata: 'center' })
  }
  // Panel KINI
  gambarCover(ctx, kiniEl, xKanan, atas, panelW, panelH)

  const label = (teks, x) => {
    ctx.fillStyle = 'rgba(43,33,24,0.85)'
    ctx.fillRect(x + 16, atas + 16, 300, 52)
    tulis(ctx, teks, x + 32, atas + 52, { ukuran: 26, tebal: true })
  }
  label(`DULU${situs.tahunFoto ? ' · ' + situs.tahunFoto.replace(' atau sebelumnya', '') : ''}`, xKiri)
  const hariIni = new Date().toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric' })
  label(`KINI · ${hariIni}`, xKanan)

  const kredit = situs.foto
    ? `Foto lama: ${situs.foto.pembuat} / ${situs.foto.koleksi} (${situs.foto.lisensi.nama})`
    : 'Foto lama: belum tersedia'
  tulis(ctx, kredit, pad, atas + panelH + 50, { ukuran: 24, warna: '#d9ccb4' })
  tulis(ctx, situs.namaKini, pad, atas + panelH + 86, { ukuran: 24, warna: '#d9ccb4' })

  return new Promise((resolve, reject) => {
    try {
      c.toBlob((b) => (b ? resolve(b) : reject(new Error('Gagal membuat gambar'))), 'image/jpeg', 0.9)
    } catch (err) {
      // SecurityError: foto lama dari server lain tanpa izin CORS
      reject(err)
    }
  })
}
