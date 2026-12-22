// Foto "kini" untuk mode demo: panel KINI dari kartu uji lapangan 21 Des 2026, label kartu dipotong,
// wajah orang lewat dan plat nomor sudah disamarkan. Dipakai sebagai pengganti kamera.
export const DEMO = {
  'balai-kota-lama': { src: '/kini/demo/balai-kota-lama.jpg', tanggal: '2026-12-21' },
  'kesawan-utara': { src: '/kini/demo/kesawan-utara.jpg', tanggal: '2026-12-21' },
  'masjid-raya': { src: '/kini/demo/masjid-raya.jpg', tanggal: '2026-12-21' },
  'istana-maimun': { src: '/kini/demo/istana-maimun.jpg', tanggal: '2026-12-21' },
}

export const adaDemo = (id) => Boolean(DEMO[id])
