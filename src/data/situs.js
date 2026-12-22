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
// titikAman   : titik memotret yang aman hasil survei lapangan (null = belum disurvei).
// titikDiJalan: titik asli fotografer ada di badan jalan; app menampilkan catatan keselamatan.
// kondisi     : catatan kondisi terkini dari uji lapangan (opsional), mis. renovasi.
// en          : terjemahan Inggris dari kolom teks (tanpa fakta tambahan).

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
    tahunFoto: '1898 atau sebelumnya',
    ringkas:
      'Kesawan adalah jalan dagang tertua di pusat Medan. Deretan ruko dan kantor dagang di sini dulu jadi wajah kota.',
    cerita:
      'Pada akhir abad ke-19, Kesawan ramai oleh toko, kantor dagang, kereta kuda, dan pejalan kaki. Sebagian ruko lama masih berdiri hari ini, berdampingan dengan bangunan baru. Coba berdiri di tengah trotoar dan arahkan kamera ke selatan, lalu cari garis atap yang sama.',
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
    tahunSingkat: '1898',
    en: {
      nama: 'Jalan Kesawan (looking south)',
      tahunFoto: '1898 or earlier',
      ringkas:
        'Kesawan is the oldest trading street in central Medan. Its rows of shophouses and trading offices were once the face of the city.',
      cerita:
        'In the late 19th century, Kesawan was busy with shops, trading offices, horse carriages, and people on foot. Some of the old shophouses still stand today, next to newer buildings. Try standing in the middle of the pavement, point your camera south, and look for the same rooflines.',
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
    tahunSingkat: '1898',
    en: {
      nama: 'Jalan Kesawan (looking north)',
      tahunFoto: '1898 or earlier',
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
    tahunFoto: '1898 atau sebelumnya',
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
    tahunSingkat: '1898',
    en: {
      nama: 'Maimun Palace',
      namaKini: 'Maimun Palace, Jl. Brigjen Katamso',
      tahunFoto: '1898 or earlier',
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
    tahunSingkat: '1898',
    en: {
      nama: 'Town Hall & Javasche Bank',
      namaKini: 'Lapangan Merdeka area',
      tahunFoto: '1898 or earlier (according to the archive)',
      ringkas: 'The town government building and a bank around the Esplanade, now Lapangan Merdeka.',
      cerita:
        'The Lapangan Merdeka area is surrounded by important colonial buildings: the town hall, a bank, the post office, and a hotel. The archive records this photo as made no later than 1898, while the Old Town Hall building known today is usually said to date from 1908. The photo may show an older building. This is one of the things we want to check together with our users.',
      petunjuk: 'Start from the side of Lapangan Merdeka. Look for an angle where the two buildings appear side by side.',
      verifikasi: [
        'The building on the left of the photo is labelled "Raads-Huis". Is it the same building as the Old Town Hall (built 1908–1909), or an older building that no longer exists?',
        'The domed building on the right is labelled Javasche Bank. Is the building still standing?',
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
