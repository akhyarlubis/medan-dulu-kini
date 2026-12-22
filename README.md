# Medan Dulu & Kini

**Live:** https://medan-dulu-kini.amplify.app

Kamera *rephotography* untuk kota Medan. Pilih bangunan tua, datangi tempatnya, dan arahkan kamera ponsel:
foto arsipnya muncul transparan di atas kamera, jadi Anda bisa mencari sudut yang sama. Satu ketukan membuat
kartu **Dulu & Kini** (foto lama di kiri, foto Anda hari ini di kanan) yang siap dibagikan.

*A rephotography camera for Medan, Indonesia. It overlays public-domain archival photos on your phone camera so
you can line up the same view, then makes a shareable then-and-now card. Built and deployed with AWS Amplify Gen 3
and the `aws-amplify` skill from the AWS Agent Toolkit.*

> Status: v0.3 (20 Des 2026, di branch `ui-v0.3`, live di preview). 5 situs, semuanya dengan foto lama domain
> publik; antarmuka dwibahasa Indonesia/Inggris. Dibuat untuk hackathon
> AWS "Amplify Your Ideas".

## Fitur

- **5 situs heritage Medan**: Jalan Kesawan (2 arah), Istana Maimun, Balai Kota & Javasche Bank, Masjid Raya
  Al-Mashun. Tiap situs punya cerita, petunjuk memotret, dan tautan arah ke Google Maps.
- **Beranda interaktif**: penggeser dulu/kini yang bisa digeser jari, tombol **Mulai jelajah**, dan tiga langkah
  cara kerja.
- **Kamera Dulu & Kini (layar penuh)**: kamera belakang dengan bingkai seukuran foto lama, tiga mode
  **Tumpuk** (atur transparansi), **Geser** (garis batas dulu/kini, bisa digeser di bingkai), dan **Garis tepi**
  (kontur foto lama dihitung di ponsel dengan operator Sobel pada `<canvas>`, untuk menyamakan garis atap dan
  jendela). Ada grid 3×3, tombol rana bulat di posisi jempol, panel kontrol yang bisa disembunyikan, dan petunjuk
  singkat saat pertama dibuka. Bila izin kamera ditolak, app menampilkan langkah pemulihan dan pilihan foto galeri.
- **Titik aman + Atur foto lama**: bila titik asli fotografer ada di badan jalan (Kesawan), app memberi catatan
  keselamatan dan pengguna memotret dari trotoar. Foto lama bisa digeser, dicubit-perbesar, dan diputar sampai
  sejajar; kartu mengikuti posisi itu dan diberi label jujur "diambil dari titik aman di dekat titik asli".
- **Dwibahasa ID/EN**: tombol ID/EN di kepala halaman; pilihan disimpan di perangkat, kunjungan pertama
  mengikuti bahasa peramban. Cerita, petunjuk, pertanyaan, dan teks kartu ikut diterjemahkan.
- **Kartu Dulu & Kini** (JPEG) dibuat di perangkat dari isi bingkai yang terlihat; bisa **Bagikan** (Web Share API)
  atau **Unduh**. Tombol **Simpan foto kini saja** mengunduh foto kamera apa adanya (resolusi penuh, tanpa metadata
  lokasi); fitur ini lahir dari uji lapangan, karena mahasiswa hanya mengunduh kartu dan kehilangan foto aslinya.
- **Hasil uji lapangan**: beranda memuat kartu buatan mahasiswa UNPAB (21 Des 2026), dengan wajah orang yang lewat
  dan plat nomor disamarkan; situs juga bisa membawa catatan kondisi terkini (mis. Istana Maimun sedang direnovasi).
- **Bantu kami memastikan**: arsip tidak selalu benar. Tiap situs menampilkan pertanyaan yang belum terjawab
  (misalnya: apakah gedung "Raads-Huis" di foto 1898 sama dengan Balai Kota Lama 1908?), dengan tombol
  **Kirim info** (email terisi) dan **Salin teks**.
- **Privasi**: tanpa server aplikasi dan tanpa unggah foto. Kartu dibuat di ponsel pengguna.

## Menjalankan di komputer sendiri

Butuh Node.js 22 atau lebih baru.

```bash
npm ci
npm run dev        # buka http://localhost:5173 (kamera jalan di localhost)
npm run build      # mengunduh foto lama ke public/foto/, lalu build ke dist/
npm run preview    # menyajikan dist/ secara lokal
```

`npm run build` menjalankan `scripts/unduh-foto.mjs` lebih dulu. Skrip ini mengunduh potongan foto lama dari
server IIIF Rijksmuseum ke `public/foto/`. Bila unduhan gagal, build tetap jalan dan app memuat foto langsung dari
server IIIF.

## Deploy ke AWS Amplify (Gen 3)

App ini statis (Vite + React) dan berjalan di paket **Basic** Amplify ($0). Amplify Gen 3 belum tersedia di
ap-southeast-1, jadi app ini memakai **us-east-1**.

```bash
aws amplifygen3 app list --region us-east-1                           # cek kredensial
aws amplifygen3 create --name medan-dulu-kini --region us-east-1      # mendeteksi Vite, menulis amplify.jsonc
aws amplifygen3 deploy --env preview --region us-east-1               # deploy ke preview, mencetak URL
aws amplifygen3 deploy --env production --region us-east-1            # setelah preview dicek
```

`amplify.jsonc` (ditulis oleh `create`): install `npm ci`, build `npm run build`, output `dist`.

Identitas AWS yang men-deploy butuh izin `amplifygen3:*` dan izin IAM untuk role environment `Amplify-*` yang
dibuat CLI. Contoh kebijakan (nomor akun diganti `<ACCOUNT_ID>`):
[docs/kebijakan-izin-amplify.json](docs/kebijakan-izin-amplify.json).

## Bagaimana app ini dibangun dengan skill Amplify (Agent Toolkit)

Skill `aws-amplify` dipasang lewat wizard `aws configure agent-toolkit` (AWS CLI 2.44.5) untuk Claude Code dan
Kiro, lalu dipakai untuk memilih Gen 3, menyiapkan `amplify.jsonc`, membuat app, dan men-deploy (preview dulu,
production setelah pemilik setuju). Catatan langkah demi langkah, termasuk galat dan cara mengatasinya, ada di
[LOG-BUILD.md](LOG-BUILD.md). Daftar bukti untuk submisi: [bukti/DAFTAR-BUKTI.md](bukti/DAFTAR-BUKTI.md).

## Struktur

```
src/data/situs.js       data situs + metadata foto (sumber, lisensi, potongan IIIF, pertanyaan terbuka, teks EN)
src/data/teks.js        teks antarmuka Indonesia/Inggris
src/lib/bahasa.jsx      pilihan bahasa (konteks React + localStorage)
src/lib/garisTepi.js    garis tepi foto lama (Sobel di canvas)
src/pages/              Beranda, Situs, Kamera, Tentang
src/lib/kartu.js        pembuat kartu Dulu & Kini (canvas)
src/lib/FotoLama.jsx    foto lama: file lokal -> IIIF -> placeholder
scripts/unduh-foto.mjs  unduh potongan foto lama saat build
public/kini/            foto "kini" untuk penggeser beranda (lihat BACA.txt)
amplify.jsonc           konfigurasi Amplify Gen 3
LOG-BUILD.md            catatan build dengan skill aws-amplify
bukti/                  bukti teks untuk submisi hackathon
```

## Menambah situs

Tambahkan satu objek ke `SITUS` di `src/data/situs.js`. Pakai hanya foto dengan lisensi terbuka (domain publik,
CC0, CC BY, CC BY-SA) dan isi `judulArsip`, `pembuat`, `koleksi`, `nomor`, `sumber`, dan `lisensi`. Bila foto ada
di lembar album, isi `region` dengan potongan IIIF `pct:x,y,lebar,tinggi` yang hanya berisi fotonya.

## Kredit dan lisensi

- Kode: MIT (lihat `LICENSE`).
- Huruf judul: Fraunces (SIL Open Font License 1.1), disajikan dari situs sendiri lewat `@fontsource/fraunces`.
- Foto lama: koleksi Rijksmuseum Amsterdam, Public Domain Mark 1.0.
  - Carl J. Kleingrothe, 1898 atau sebelumnya: RP-F-AA3189-9, RP-F-AA3189-8, RP-F-AA3189-5.
  - Anonim, sekitar 1900–1920: RP-F-F01149-MP (menara Masjid Raya Al-Mashun).
  - Rincian per foto ada di halaman **Tentang** di app dan di `src/data/situs.js`.
