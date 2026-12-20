// Mengunduh foto lama (domain publik, Rijksmuseum IIIF) ke public/foto/<id>.jpg.
// Dijalankan otomatis sebelum build (npm run build -> prebuild), termasuk di server build Amplify.
// Jika unduhan gagal, build TIDAK gagal: app memakai cadangan langsung dari server IIIF.
import { mkdir, stat, writeFile } from 'node:fs/promises'
import { SITUS, urlFotoIIIF } from '../src/data/situs.js'

const folder = new URL('../public/foto/', import.meta.url)
await mkdir(folder, { recursive: true })

let ok = 0
let lewati = 0
let gagal = 0
for (const situs of SITUS) {
  if (!situs.foto) continue
  const tujuan = new URL(`${situs.id}.jpg`, folder)
  try {
    await stat(tujuan)
    lewati++
    continue
  } catch {}
  const url = urlFotoIIIF(situs, 1600)
  try {
    const res = await fetch(url, { signal: AbortSignal.timeout(20000) })
    if (!res.ok) throw new Error(`HTTP ${res.status}`)
    const buf = Buffer.from(await res.arrayBuffer())
    await writeFile(tujuan, buf)
    ok++
    console.log(`✓ ${situs.id} (${Math.round(buf.length / 1024)} KB)`)
  } catch (err) {
    gagal++
    console.warn(`! ${situs.id}: gagal unduh (${err.message}); app akan memakai cadangan IIIF`)
  }
}
console.log(`Foto lama: ${ok} diunduh, ${lewati} sudah ada, ${gagal} gagal.`)
