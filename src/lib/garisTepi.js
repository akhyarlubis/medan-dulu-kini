// Garis tepi (kontur) dari foto lama, dihitung di ponsel dengan operator Sobel di <canvas>.
// Hasilnya PNG transparan berisi garis berwarna terang, untuk ditumpuk di atas kamera sehingga
// pengguna bisa menyamakan garis atap, jendela, dan tiang dengan bangunan di depannya.

const tembolok = new Map()

/**
 * @param {HTMLImageElement} img  foto lama yang sudah dimuat (sumber sama, atau CORS diizinkan)
 * @param {object} opsi
 * @param {number} opsi.lebarMaks  lebar kerja (px); lebih kecil = lebih cepat dan garis lebih tegas
 * @param {number} opsi.ambang     persentil kekuatan tepi yang dibuang (0.88 = simpan 12% tepi terkuat)
 * @param {number[]} opsi.warna    warna garis [r, g, b]
 * @returns {string} data URL PNG
 */
export function buatGarisTepi(img, { lebarMaks = 900, ambang = 0.88, warna = [255, 222, 150] } = {}) {
  const kunci = `${img.currentSrc || img.src}|${lebarMaks}|${ambang}|${warna}`
  if (tembolok.has(kunci)) return tembolok.get(kunci)

  const w0 = img.naturalWidth
  const h0 = img.naturalHeight
  if (!w0 || !h0) throw new Error('Foto lama belum dimuat')
  const skala = Math.min(1, lebarMaks / w0)
  const w = Math.max(3, Math.round(w0 * skala))
  const h = Math.max(3, Math.round(h0 * skala))

  const c = document.createElement('canvas')
  c.width = w
  c.height = h
  const ctx = c.getContext('2d', { willReadFrequently: true })
  ctx.drawImage(img, 0, 0, w, h)
  const { data } = ctx.getImageData(0, 0, w, h) // SecurityError bila gambar dari server lain tanpa CORS

  // 1. Abu-abu
  const abu = new Float32Array(w * h)
  for (let i = 0, p = 0; i < abu.length; i++, p += 4) {
    abu[i] = 0.299 * data[p] + 0.587 * data[p + 1] + 0.114 * data[p + 2]
  }

  // 2. Haluskan (Gauss 3x3) supaya butiran foto tua tidak jadi garis
  const halus = new Float32Array(w * h)
  for (let y = 1; y < h - 1; y++) {
    for (let x = 1; x < w - 1; x++) {
      const i = y * w + x
      halus[i] =
        (abu[i - w - 1] + 2 * abu[i - w] + abu[i - w + 1] +
          2 * abu[i - 1] + 4 * abu[i] + 2 * abu[i + 1] +
          abu[i + w - 1] + 2 * abu[i + w] + abu[i + w + 1]) / 16
    }
  }

  // 3. Sobel: besar gradien tiap piksel
  const besar = new Float32Array(w * h)
  let maks = 0
  for (let y = 2; y < h - 2; y++) {
    for (let x = 2; x < w - 2; x++) {
      const i = y * w + x
      const gx =
        -halus[i - w - 1] + halus[i - w + 1] - 2 * halus[i - 1] + 2 * halus[i + 1] - halus[i + w - 1] + halus[i + w + 1]
      const gy =
        -halus[i - w - 1] - 2 * halus[i - w] - halus[i - w + 1] + halus[i + w - 1] + 2 * halus[i + w] + halus[i + w + 1]
      const m = Math.sqrt(gx * gx + gy * gy)
      besar[i] = m
      if (m > maks) maks = m
    }
  }
  if (maks === 0) throw new Error('Foto lama tanpa tepi')

  // 4. Ambang berdasarkan persentil (histogram 512 kotak), jadi cocok untuk foto terang maupun pudar
  const KOTAK = 512
  const histo = new Uint32Array(KOTAK)
  for (let i = 0; i < besar.length; i++) histo[Math.min(KOTAK - 1, ((besar[i] / maks) * KOTAK) | 0)]++
  const target = besar.length * ambang
  let jumlah = 0
  let batas = 0
  for (let k = 0; k < KOTAK; k++) {
    jumlah += histo[k]
    if (jumlah >= target) {
      batas = (k / KOTAK) * maks
      break
    }
  }
  const rentang = Math.max(1, maks * 0.35 - batas)

  // 5. Tulis garis: makin kuat tepinya, makin pekat
  const keluar = ctx.createImageData(w, h)
  const o = keluar.data
  for (let i = 0, p = 0; i < besar.length; i++, p += 4) {
    const m = besar[i]
    if (m <= batas) continue
    o[p] = warna[0]
    o[p + 1] = warna[1]
    o[p + 2] = warna[2]
    o[p + 3] = Math.min(255, 110 + ((m - batas) / rentang) * 145)
  }
  ctx.putImageData(keluar, 0, 0)
  const url = c.toDataURL('image/png')
  tembolok.set(kunci, url)
  return url
}
