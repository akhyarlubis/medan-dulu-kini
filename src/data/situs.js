// Data situs untuk kerangka awal (5 situs contoh).
// Semua foto lama di sini berstatus domain publik (Public Domain Mark 1.0) dari Rijksmuseum Amsterdam.
// Tidak ada aset atau logo BWS / deliheritage di sini.
//
// foto.iiif   : ID gambar IIIF Rijksmuseum (iiif.micr.io). Dipakai untuk mengunduh foto saat build
//               (scripts/unduh-foto.mjs) dan sebagai cadangan langsung bila file lokal tidak ada.
// foto.region : potongan IIIF "pct:x,y,lebar,tinggi" yang hanya berisi foto (tanpa halaman album/keterangan).
// koordinat   : PERKIRAAN, wajib dicek di lapangan sebelum uji relawan.
// verifikasi  : pertanyaan yang belum terjawab, ditampilkan sebagai ajakan "Bantu kami memastikan".

const RIJKS_LISENSI = {
  nama: 'Public Domain Mark 1.0',
  url: 'https://creativecommons.org/publicdomain/mark/1.0/',
}

export const SITUS = [
  {
    id: 'kesawan-selatan',
    nama: 'Jalan Kesawan (arah selatan)',
    namaKini: 'Jl. Ahmad Yani, Kesawan',
    tahunFoto: '1898 atau sebelumnya',
    ringkas:
      'Kesawan adalah jalan dagang tertua di pusat Medan. Deretan ruko dan kantor dagang di sini dulu jadi wajah kota.',
    cerita:
      'Pada akhir abad ke-19, Kesawan ramai oleh toko, kantor dagang, kereta kuda, dan pejalan kaki. Sebagian ruko lama masih berdiri hari ini, berdampingan dengan bangunan baru. Coba berdiri di tengah trotoar dan arahkan kamera ke selatan, lalu cari garis atap yang sama.',
    petunjuk: 'Berdiri di sisi jalan, menghadap ke selatan. Cocokkan garis atap ruko di kiri dan kanan.',
    koordinat: { lat: 3.5868, lng: 98.6796 },
    foto: {
      iiif: 'zbeFp',
      // Hanya area foto (tanpa kertas album dan keterangan), diukur 20 Des 2026.
      region: 'pct:18.67,23.56,59.92,46.48',
      judulArsip: 'Kesawanstraat in Medan met winkels, rijtuigen en voorbijgangers, gezien naar het zuiden',
      pembuat: 'Carl J. Kleingrothe',
      koleksi: 'Rijksmuseum Amsterdam',
      nomor: 'RP-F-AA3189-9',
      sumber: 'https://id.rijksmuseum.nl/200647220',
      lisensi: RIJKS_LISENSI,
    },
    verifikasi: ['Di titik mana fotografer berdiri? Ruko mana saja di foto yang masih berdiri?'],
  },
  {
    id: 'kesawan-utara',
    nama: 'Jalan Kesawan (arah utara)',
    namaKini: 'Jl. Ahmad Yani, Kesawan',
    tahunFoto: '1898 atau sebelumnya',
    ringkas: 'Sudut lain dari jalan yang sama, kali ini menghadap ke utara.',
    cerita:
      'Foto ini diambil oleh fotografer yang sama dengan sudut sebaliknya. Dua foto dari satu jalan memberi kesempatan membandingkan apa yang bertahan dan apa yang hilang di kedua arah.',
    petunjuk: 'Berdiri di sisi jalan, menghadap ke utara. Perhatikan lebar jalan dan tinggi bangunan.',
    koordinat: { lat: 3.5855, lng: 98.6803 },
    foto: {
      iiif: 'HHfPM',
      // Hanya area foto (tanpa kertas album dan keterangan), diukur 20 Des 2026.
      region: 'pct:18.92,21.83,60.25,47.50',
      judulArsip: 'Kesawanstraat in Medan met winkels, rijtuigen en voorbijgangers, gezien naar het noorden',
      pembuat: 'Carl J. Kleingrothe',
      koleksi: 'Rijksmuseum Amsterdam',
      nomor: 'RP-F-AA3189-8',
      sumber: 'https://id.rijksmuseum.nl/200473230',
      lisensi: RIJKS_LISENSI,
    },
    verifikasi: ['Di titik mana fotografer berdiri? Ruko mana saja di foto yang masih berdiri?'],
  },
  {
    id: 'istana-maimun',
    nama: 'Istana Maimun',
    namaKini: 'Istana Maimun, Jl. Brigjen Katamso',
    tahunFoto: '1898 atau sebelumnya',
    ringkas: 'Istana Kesultanan Deli, mulai dibangun 1888 pada masa Sultan Ma’mun Al Rasyid Perkasa Alamsyah.',
    cerita:
      'Istana Maimun memadukan unsur Melayu, Islam, dan Eropa. Sampai hari ini istana masih dipakai keluarga Kesultanan Deli dan terbuka untuk pengunjung. Bandingkan bentuk atap, tangga depan, dan halaman di foto lama dengan yang Anda lihat sekarang.',
    petunjuk: 'Berdiri di halaman depan, agak jauh dari tangga utama, menghadap fasad istana.',
    koordinat: { lat: 3.5752, lng: 98.6837 },
    foto: {
      iiif: 'myuce',
      // Hanya area foto bawah (tanpa pinggir kertas album dan teks keterangan), diukur 20 Des 2026.
      region: 'pct:20.50,51.20,57.67,23.87',
      judulArsip:
        'Raadhuis en Javasche Bank (boven) en Paleis van de Sultan van Deli (onder) in Medan — bagian bawah',
      pembuat: 'Carl J. Kleingrothe',
      koleksi: 'Rijksmuseum Amsterdam',
      nomor: 'RP-F-AA3189-5',
      sumber: 'https://id.rijksmuseum.nl/200647193',
      lisensi: RIJKS_LISENSI,
    },
    verifikasi: ['Di titik mana fotografer berdiri? Apakah pagar dan jalan di depan istana masih di tempat yang sama?'],
  },
  {
    id: 'balai-kota-lama',
    nama: 'Balai Kota & Javasche Bank',
    namaKini: 'Kawasan Lapangan Merdeka',
    tahunFoto: '1898 atau sebelumnya (menurut arsip)',
    ringkas: 'Gedung pemerintahan kota dan bank di sekitar Esplanade, kini Lapangan Merdeka.',
    cerita:
      'Kawasan Lapangan Merdeka dikelilingi gedung kolonial penting: balai kota, bank, kantor pos, dan hotel. Arsip mencatat foto ini dibuat paling lambat 1898, sedangkan gedung Balai Kota Lama yang dikenal sekarang umumnya disebut berasal dari 1908. Bisa jadi foto ini menunjukkan gedung yang lebih tua. Ini salah satu hal yang ingin kami cek bersama pengguna.',
    petunjuk: 'Mulai dari sisi Lapangan Merdeka. Cari sudut di mana dua gedung terlihat bersebelahan.',
    koordinat: { lat: 3.5893, lng: 98.6779 },
    foto: {
      iiif: 'myuce',
      // Hanya area foto atas (tanpa pinggir kertas album dan teks keterangan), diukur 20 Des 2026.
      region: 'pct:20.67,19.08,57.83,27.93',
      judulArsip:
        'Raadhuis en Javasche Bank (boven) en Paleis van de Sultan van Deli (onder) in Medan — bagian atas',
      pembuat: 'Carl J. Kleingrothe',
      koleksi: 'Rijksmuseum Amsterdam',
      nomor: 'RP-F-AA3189-5',
      sumber: 'https://id.rijksmuseum.nl/200647193',
      lisensi: RIJKS_LISENSI,
    },
    verifikasi: [
      'Gedung di kiri foto disebut "Raads-Huis". Apakah ini gedung yang sama dengan Balai Kota Lama (dibangun 1908–1909), atau gedung lebih tua yang sudah tidak ada?',
      'Gedung berkubah di kanan disebut Javasche Bank. Apakah gedungnya masih berdiri?',
      'Di titik mana fotografer berdiri?',
    ],
  },
  {
    id: 'masjid-raya',
    nama: 'Masjid Raya Al-Mashun',
    namaKini: 'Masjid Raya Al-Mashun, Jl. Sisingamangaraja',
    tahunFoto: 'sekitar 1900–1920',
    ringkas: 'Masjid agung Kesultanan Deli, dibangun 1906 sampai 1909, tak jauh dari Istana Maimun.',
    cerita:
      'Masjid Raya Al-Mashun dibangun atas prakarsa Sultan Ma’mun Al Rasyid. Foto lama ini berasal dari album perjalanan seorang pelancong tak dikenal dan memperlihatkan menara masjid yang berdiri di tengah lapangan rumput. Bandingkan bentuk menara dan apa yang kini mengelilinginya.',
    petunjuk: 'Cari menara masjid, lalu mundur sampai seluruh menara masuk bingkai, dengan pagar rendah di bagian bawah.',
    koordinat: { lat: 3.5751, lng: 98.6873 },
    foto: {
      iiif: 'wRhPe',
      // Hanya area foto (tanpa halaman album biru dan foto tetangganya), diukur 20 Des 2026.
      region: 'pct:22.88,4.79,50.38,87.82',
      judulArsip: 'Minaret van de Grote Moskee (Masjid Raya Al Mashun) in Medan',
      pembuat: 'Anonim',
      koleksi: 'Rijksmuseum Amsterdam',
      nomor: 'RP-F-F01149-MP',
      sumber: 'https://id.rijksmuseum.nl/200337581',
      lisensi: RIJKS_LISENSI,
    },
    verifikasi: ['Di titik mana fotografer berdiri? Lapangan di depan menara kini menjadi apa?'],
  },
]

export function cariSitus(id) {
  return SITUS.find((s) => s.id === id) || null
}

// URL foto lama. Utamakan file lokal hasil unduhan saat build (public/foto/<id>.jpg),
// dengan cadangan langsung ke server IIIF Rijksmuseum.
export function urlFotoLokal(situs) {
  return `/foto/${situs.id}.jpg`
}

// Ukuran "!n,n" = muat di kotak n x n tanpa memperbesar. IIIF 3 menolak (HTTP 400) permintaan lebar tetap
// yang melebihi ukuran asli potongan, misalnya foto potret Masjid Raya.
export function urlFotoIIIF(situs, sisi = 1600) {
  const f = situs.foto
  const region = f.region || 'full'
  return `https://iiif.micr.io/${f.iiif}/${region}/!${sisi},${sisi}/0/default.jpg`
}

export function urlPeta(situs) {
  const { lat, lng } = situs.koordinat
  return `https://www.google.com/maps/search/?api=1&query=${lat},${lng}`
}
