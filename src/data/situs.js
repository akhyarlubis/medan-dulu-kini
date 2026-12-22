// Data situs untuk kerangka awal (5 situs contoh).
// Semua foto lama di sini berstatus domain publik (Public Domain Mark 1.0) dari Rijksmuseum Amsterdam.
// Tidak ada aset atau logo BWS / deliheritage di sini.
//
// foto.iiif   : ID gambar IIIF Rijksmuseum (iiif.micr.io). Dipakai untuk mengunduh foto saat build
//               (scripts/unduh-foto.mjs) dan sebagai cadangan langsung bila file lokal tidak ada.
// foto.region : potongan IIIF "pct:x,y,lebar,tinggi" yang hanya berisi foto (tanpa halaman album/keterangan).
// koordinat   : PERKIRAAN, wajib dicek di lapangan sebelum uji relawan.
// verifikasi  : pertanyaan yang belum terjawab, ditampilkan sebagai ajakan "Bantu kami memastikan".
// tahunSingkat: tahun foto untuk lencana dan kartu.
// catatanTahun: penjelasan singkat bila tahun katalog arsip berbeda dari perkiraan kami.
// titikAman   : titik memotret yang aman hasil survei lapangan (null = belum disurvei).
// titikDiJalan: titik asli fotografer ada di badan jalan; app menampilkan catatan keselamatan.
// kondisi     : catatan kondisi terkini dari uji lapangan (opsional), mis. renovasi.
// en          : terjemahan Inggris dari kolom teks (tanpa fakta tambahan).

// Album Kleingrothe (RP-F-AA3189-*): katalog Rijksmuseum "in or before 1898", tetapi lembar Balai Kota
// memuat Balai Kota Lama (1908–1909, arsitek C. Boon) dan De Javasche Bank (1909–1910, Ed. Cuypers).
// Roots.gov.sg memberi c.1900–1915. Jadi kami menulis "awal 1900-an" (diperiksa 22 Des 2026).
const CATATAN_KLEINGROTHE = {
  id: 'Katalog Rijksmuseum mencatat album foto ini "in or before 1898". Namun salah satu lembarnya memuat gedung Balai Kota Lama (dibangun 1908–1909) dan De Javasche Bank (1909–1910), jadi foto-foto album ini kemungkinan dibuat sekitar 1910–1915.',
  en: 'The Rijksmuseum catalogue dates this album "in or before 1898". But one of its pages shows the Old Town Hall (built 1908–1909) and De Javasche Bank (1909–1910), so the photos in this album were probably taken around 1910–1915.',
}

const RIJKS_LISENSI = {
  nama: 'Public Domain Mark 1.0',
  url: 'https://creativecommons.org/publicdomain/mark/1.0/',
}

export const SITUS = [
  {
    id: 'kesawan-selatan',
    titikDiJalan: true, // fotografer berdiri di tengah jalan; tampilkan catatan keselamatan
    titikAman: null, // diisi dari survei mahasiswa, mis. { keterangan: '...', en: '...', lat, lng }
    nama: 'Jalan Kesawan (arah selatan)',
    namaKini: 'Jl. Ahmad Yani, Kesawan',
    tahunFoto: 'awal 1900-an',
    catatanTahun: CATATAN_KLEINGROTHE.id,
    ringkas:
      'Kesawan adalah jalan dagang tertua di pusat Medan. Deretan ruko dan kantor dagang di sini dulu jadi wajah kota.',
    cerita:
      'Pada awal abad ke-20, Kesawan ramai oleh toko, kantor dagang, kereta kuda, dan pejalan kaki. Sebagian ruko lama masih berdiri hari ini, berdampingan dengan bangunan baru. Coba berdiri di tengah trotoar dan arahkan kamera ke selatan, lalu cari garis atap yang sama.',
    petunjuk:
      'Foto ini diambil di jalan utama yang lebar (Jl. Ahmad Yani), dari dekat sebuah persimpangan, menghadap ke selatan. Jangan memotret dari jalan samping yang sempit. Patokan: gedung dua lantai berserambi tiang besar di kiri, dan gedung sudut di kanan. Berdiri di trotoar sudut persimpangan, lalu cocokkan garis atap di kedua sisi.',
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
    tahunSingkat: 'awal 1900-an',
    en: {
      nama: 'Jalan Kesawan (looking south)',
      tahunFoto: 'early 1900s',
      tahunSingkat: 'early 1900s',
      catatanTahun: CATATAN_KLEINGROTHE.en,
      ringkas:
        'Kesawan is the oldest trading street in central Medan. Its rows of shophouses and trading offices were once the face of the city.',
      cerita:
        'In the early 20th century, Kesawan was busy with shops, trading offices, horse carriages, and people on foot. Some of the old shophouses still stand today, next to newer buildings. Try standing in the middle of the pavement, point your camera south, and look for the same rooflines.',
      petunjuk:
        'This photo was taken on the wide main street (Jl. Ahmad Yani), near a crossroads, facing south. Do not shoot from a narrow side street. Landmarks: a two-storey building with a large columned porch on the left, and a corner building on the right. Stand on the pavement at the corner of the crossroads, then match the rooflines on both sides.',
      verifikasi: ['Where exactly did the photographer stand? Which shophouses in the photo are still standing?'],
    },
  },
  {
    id: 'kesawan-utara',
    titikDiJalan: true, // fotografer berdiri di tengah jalan; tampilkan catatan keselamatan
    titikAman: null, // diisi dari survei mahasiswa, mis. { keterangan: '...', en: '...', lat, lng }
    nama: 'Jalan Kesawan (arah utara)',
    namaKini: 'Jl. Ahmad Yani, Kesawan',
    tahunFoto: 'awal 1900-an',
    catatanTahun: CATATAN_KLEINGROTHE.id,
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
    tahunSingkat: 'awal 1900-an',
    en: {
      nama: 'Jalan Kesawan (looking north)',
      tahunFoto: 'early 1900s',
      tahunSingkat: 'early 1900s',
      catatanTahun: CATATAN_KLEINGROTHE.en,
      ringkas: 'Another view of the same street, this time facing north.',
      cerita:
        'This photo was taken by the same photographer from the opposite direction. Two photos of one street are a chance to compare what has survived and what has disappeared in both directions.',
      petunjuk: 'Stand at the side of the street, facing north. Pay attention to the width of the street and the height of the buildings.',
      verifikasi: ['Where exactly did the photographer stand? Which shophouses in the photo are still standing?'],
    },
  },
  {
    id: 'istana-maimun',
    nama: 'Istana Maimun',
    namaKini: 'Istana Maimun, Jl. Brigjen Katamso',
    tahunFoto: 'awal 1900-an',
    catatanTahun: CATATAN_KLEINGROTHE.id,
    ringkas: 'Istana Kesultanan Deli, mulai dibangun 1888 pada masa Sultan Ma’mun Al Rasyid Perkasa Alamsyah.',
    cerita:
      'Istana Maimun memadukan unsur Melayu, Islam, dan Eropa. Sampai hari ini istana masih dipakai keluarga Kesultanan Deli dan terbuka untuk pengunjung. Bandingkan bentuk atap, tangga depan, dan halaman di foto lama dengan yang Anda lihat sekarang.',
    petunjuk: 'Berdiri di halaman depan, agak jauh dari tangga utama, menghadap fasad istana.',
    kondisi:
      'Sedang direnovasi (Desember 2026): ada perancah di fasad, dan halaman depan masih berupa tanah. Terekam saat uji lapangan 21 Desember 2026.',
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
    tahunSingkat: 'awal 1900-an',
    en: {
      nama: 'Maimun Palace',
      namaKini: 'Maimun Palace, Jl. Brigjen Katamso',
      tahunFoto: 'early 1900s',
      tahunSingkat: 'early 1900s',
      catatanTahun: CATATAN_KLEINGROTHE.en,
      ringkas: 'The palace of the Deli Sultanate, begun in 1888 under Sultan Ma’mun Al Rasyid Perkasa Alamsyah.',
      cerita:
        'Maimun Palace blends Malay, Islamic, and European elements. To this day the palace is still used by the family of the Deli Sultanate and is open to visitors. Compare the shape of the roof, the front steps, and the grounds in the old photo with what you see now.',
      petunjuk: 'Stand in the front yard, some distance from the main steps, facing the palace front.',
      kondisi:
        'Under renovation (December 2026): there is scaffolding on the facade, and the front yard is still bare earth. Recorded during the field test on 21 December 2026.',
      verifikasi: ['Where exactly did the photographer stand? Are the fence and the road in front of the palace still in the same place?'],
    },
  },
  {
    id: 'balai-kota-lama',
    nama: 'Balai Kota & Javasche Bank',
    namaKini: 'Kawasan Lapangan Merdeka',
    tahunFoto: 'awal 1900-an',
    catatanTahun: CATATAN_KLEINGROTHE.id,
    ringkas: 'Gedung pemerintahan kota dan bank di sekitar Esplanade, kini Lapangan Merdeka.',
    cerita:
      'Kawasan Lapangan Merdeka dikelilingi gedung kolonial penting: balai kota, bank, kantor pos, dan hotel. Di foto ini tampak Balai Kota Lama (dibangun 1908–1909, rancangan C. Boon) dan De Javasche Bank (1909–1910, rancangan Ed. Cuypers). Keduanya masih berdiri hari ini.',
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
      'Kapan tepatnya foto ini dibuat? Apakah ada foto atau catatan lain yang membantu memastikan tahunnya?',
      'Di titik mana fotografer berdiri?',
    ],
    tahunSingkat: 'awal 1900-an',
    en: {
      nama: 'Town Hall & Javasche Bank',
      namaKini: 'Lapangan Merdeka area',
      tahunFoto: 'early 1900s',
      tahunSingkat: 'early 1900s',
      catatanTahun: CATATAN_KLEINGROTHE.en,
      ringkas: 'The town government building and a bank around the Esplanade, now Lapangan Merdeka.',
      cerita:
        'The Lapangan Merdeka area is surrounded by important colonial buildings: the town hall, a bank, the post office, and a hotel. This photo shows the Old Town Hall (built 1908–1909, designed by C. Boon) and De Javasche Bank (1909–1910, designed by Ed. Cuypers). Both still stand today.',
      petunjuk: 'Start from the side of Lapangan Merdeka. Look for an angle where the two buildings appear side by side.',
      verifikasi: [
        'When exactly was this photo taken? Do you know other photos or records that help pin down the year?',
        'Where exactly did the photographer stand?',
      ],
    },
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
    tahunSingkat: '1900–1920',
    en: {
      nama: 'Al-Mashun Great Mosque',
      namaKini: 'Masjid Raya Al-Mashun, Jl. Sisingamangaraja',
      tahunFoto: 'around 1900–1920',
      ringkas: 'The great mosque of the Deli Sultanate, built from 1906 to 1909, not far from Maimun Palace.',
      cerita:
        'Al-Mashun Great Mosque was built on the initiative of Sultan Ma’mun Al Rasyid. This old photo comes from the travel album of an unknown traveller and shows the mosque’s minaret standing in a grass field. Compare the shape of the minaret and what surrounds it today.',
      petunjuk: 'Find the mosque’s minaret, then step back until the whole minaret fits in the frame, with the low fence at the bottom.',
      verifikasi: ['Where exactly did the photographer stand? What has the field in front of the minaret become?'],
    },
  },
]

// Teks situs dalam bahasa yang dipilih. Bagian `en` menimpa kolom berbahasa Indonesia.
export function teksSitus(situs, bahasa) {
  if (!situs) return null
  return bahasa === 'en' && situs.en ? { ...situs, ...situs.en } : situs
}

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
