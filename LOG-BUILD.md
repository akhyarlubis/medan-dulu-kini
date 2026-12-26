# Log build: bagaimana skill Amplify dipakai

Catatan ini mendampingi screenshot di `bukti/` sebagai bukti syarat no. 1 (skill Amplify dari Agent Toolkit for
AWS dipakai membangun app). Tambahkan baris baru setiap ada langkah penting.

## 20 Des 2026: kerangka v0.1

- Sumber skill: `aws-amplify` dari repositori resmi Agent Toolkit for AWS
  (github.com/aws/agent-toolkit-for-aws, `skills/core-skills/aws-amplify`, metadata version 3).
- Keputusan yang mengikuti skill:
  - **Gen 3** (`aws amplifygen3`), karena proyek baru tanpa file Amplify (aturan "Gen 3 or Gen 2: Decide First").
  - App statis **Vite**: menurut tabel *Framework Adapters* di `references/getting-started.md`, Vite tidak butuh
    adapter dan output-nya `dist`; `aws amplifygen3 create` akan mendeteksinya dan menulis `amplify.jsonc`.
  - Router berbasis hash, sehingga tidak perlu `spa_fallback` (`references/core-routes.md`). Tidak memakai rute
    `"/*"`, yang menurut skill membuat app kosong.
  - Deploy pertama ke **preview**; production hanya setelah pemilik setuju (Critical Rule 3).
  - Tanpa backend, tanpa database, tanpa layanan berbayar lain: tetap di paket **Basic ($0)**.
  - `.gitignore` mengecualikan `.env*`, `.secrets/`, dan `/.amplify/` (bagian *Security Considerations*).
  - `npm run build` dicek lokal sebelum deploy (Critical Rule 2): build berhasil, 35 modul, JS 52.9 KB gzip.
- Ditulis oleh: Claude (proyek Claude "Amplify Your Ideas"), dijalankan/di-deploy oleh Akhyar dari laptop.

## 20 Des 2026: persiapan Agent Toolkit (dijalankan Claude dari laptop lewat Remote Control)

- 14.37 WIB: AWS CLI 2.32.28 (terlalu lama untuk `amplifygen3`), uv 0.11.21 sudah ada.
- 14.46 WIB: AWS CLI di-upgrade lewat `winget upgrade Amazon.AWSCLI` ke **2.44.5**; perintah
  `aws amplifygen3` dan `aws configure agent-toolkit` tersedia. Bukti: `bukti/01-aws-cli-versi.txt`.
- 15.01 WIB: Akhyar login sendiri (`aws configure sso --profile amplify`); `sts get-caller-identity` menyebut
  role **AmplifyBuild** (user <user>), region default ap-southeast-1. Bukti: `bukti/02-login-aws.txt`.
- 15.06 WIB: wizard Agent Toolkit muncul langsung di akhir `aws configure sso` dan dijalankan Akhyar sendiri:
  agen terdeteksi Claude Code, Codex, Kiro; 28 skill default terpasang, termasuk **aws-amplify**; server MCP AWS
  dikonfigurasi untuk Claude Code dan Kiro (ap-southeast-1); auto-update skill aktif. Bukti:
  `bukti/03a-wizard-deteksi-agen.png`, `bukti/03b-wizard-daftar-skill-aws-amplify.png`,
  `bukti/03-wizard-agent-toolkit.png`.
- 15.08 WIB: folder skill `aws-amplify` (SKILL.md + references) ada di `.kiro`, `.claude` dan `.agents`.
  Bukti: `bukti/05-folder-skill-amplify.txt`.
- 15.08 WIB: Claude memuat skill aws-amplify di Claude Code dan menjalankan Critical Rule 1
  (`aws amplifygen3 app list`):
  - ap-southeast-1: `Amplify is not available in the ap-southeast-1 Region.` (exit 244), jadi pakai **us-east-1**.
  - us-east-1: **AccessDenied**, karena role AmplifyBuild belum punya izin `amplifygen3:ListApps`.
    Deploy dihentikan; permission set perlu ditambah izin oleh admin. Bukti: `bukti/05b-amplify-app-list.txt`.
- 15.17 WIB: izin amplifygen3 ditambah admin; `app list` us-east-1 berhasil ("No apps found").
- 15.18 WIB: `npm run build` lokal (Critical Rule 2): sebelumnya `npm install` karena vite belum terpasang di
  laptop; build berhasil, 35 modul, JS 52.88 KB gzip.
- 15.20 WIB: `aws amplifygen3 create --name medan-dulu-kini --region us-east-1` **gagal** (exit 254): CLI sempat
  membuat 2 role IAM (`Amplify-medan-dulu-kini-preview-role-45ba5e5c`, `...-production-role-885ccf16`), lalu gagal
  dan tidak bisa membersihkannya karena AmplifyBuild tidak punya `iam:ListAttachedRolePolicies`. App tidak dibuat,
  `amplify.jsonc` tidak ditulis. Role IAM tidak dikenai biaya. Usulan kebijakan izin:
  `bukti/kebijakan-izin-AmplifyBuild.json`. Bukti: `bukti/06-amplify-create.txt`.
- 15.33 WIB: setelah kebijakan izin diperbarui admin, `create` diulang dan **berhasil**: app `medan-dulu-kini`
  (us-east-1), environment `preview` (default) dan `production`; `amplify.jsonc` ditulis CLI
  (`npm ci` / `npm run build` / `dist`). Bukti: `bukti/06-amplify-create-2.txt`.
- 15.34 WIB: `aws amplifygen3 deploy --env preview --region us-east-1`: **Deployment succeeded** (9.3 s),
  DeploymentID e9yqglc289. URL preview: https://preview-h535--medan-dulu-kini.amplify.app (menjawab 200; 5 kartu
  situs, foto lama /foto/*.jpg menjawab 200). Bukti: `bukti/07-deploy-preview.txt`,
  `bukti/07b-preview-live-browser.jpg`. Production **belum**: menunggu "ya" dari Akhyar (Critical Rule 3).

## 20 Des 2026: v0.2, merapikan data situs (disetujui Akhyar, 15.43 WIB)

- Potongan IIIF lembar album RP-F-AA3189-5 (`myuce`) diukur dari piksel lembar 1200 px, supaya hanya berisi
  foto tanpa kertas album dan teks keterangan: Balai Kota `pct:20.67,19.08,57.83,27.93`, Istana Maimun
  `pct:20.50,51.20,57.67,23.87`.
- Masjid Raya Al-Mashun kini punya foto lama: *Minaret van de Grote Moskee (Masjid Raya Al Mashun) in Medan*,
  anonim, sekitar 1900–1920, Rijksmuseum **RP-F-F01149-MP** (https://id.rijksmuseum.nl/200337581), IIIF `wRhPe`,
  lisensi **Public Domain Mark 1.0** (dicek di record Linked Art Rijksmuseum). Ditemukan lewat API
  `data.rijksmuseum.nl/search/collection`. Potongan `pct:22.88,4.79,50.38,87.82` (tanpa halaman album biru).
- Kotak "Masih kami cek" diganti ajakan warga **"Bantu kami memastikan"**: pertanyaan per situs + tombol
  "Kirim info" (mailto tanpa penerima, subjek dan isi terisi) dan "Salin teks".
- Perbaikan: IIIF 3 menolak lebar tetap 1600 px untuk potongan yang lebih kecil (HTTP 400 pada foto potret
  masjid), jadi URL IIIF memakai ukuran `!1600,1600` (muat tanpa memperbesar). Foto potret dibatasi 75vh.
- Deploy preview 2 dan 3 berhasil (`1s511syn21`, `ltxyaspte1`). Bukti: `bukti/07c-deploy-preview-2.txt`,
  `bukti/07d-deploy-preview-3.txt`, `bukti/07e-bantu-kami-memastikan.jpg`, `bukti/07f-masjid-raya-foto-lama.jpg`,
  `bukti/07g-balai-kota-potongan-rapat.jpg`.
- 15.57 WIB: penerima "Kirim info" diisi email yang ditetapkan Akhyar; deploy preview `h54ivsxs67` berhasil.

## 20 Des 2026: production live

- 16.01 WIB: Akhyar menyetujui ("ya, deploy production"). `aws amplifygen3 deploy --env production --region us-east-1`:
  **Deployment succeeded** (7.6 s), DeploymentID `1gah65askx`.
- URL publik untuk juri: **https://medan-dulu-kini.amplify.app** (menjawab 200; 5 situs dan 5 foto lama termuat).
- Bukti: `bukti/10-production-live.txt`, `bukti/10b-production-live-browser.jpg`.

## 20 Des 2026: repo GitHub publik + foto Kesawan

- Potongan IIIF dua foto Kesawan dirapatkan (tanpa kertas album dan keterangan): selatan
  `pct:18.67,23.56,59.92,46.48`, utara `pct:18.92,21.83,60.25,47.50`. Deploy preview `79swsmpinv` berhasil.
- README diperbarui ke v0.2 (URL live, region us-east-1, fitur, deploy, izin, kredit foto).
- Sebelum publik: nomor akun AWS, nama user SSO, dan ID otorisasi disamarkan di file bukti; `PANDUAN-LANGKAH.md`
  (memuat URL portal SSO) dan gambar bukti tidak ikut repo.
- Repo publik: https://github.com/akhyarlubis/medan-dulu-kini (commit awal `d4215f3`).
- 16.24 WIB: Akhyar menyetujui ("ya, production"); deploy production `tlwxd6ck6u` berhasil (5.7 s), foto Kesawan
  baru terverifikasi di https://medan-dulu-kini.amplify.app. Bukti: `bukti/10c-production-2.txt`.

## 20 Des 2026: UI v0.3 (beranda, dwibahasa, kamera layar penuh)

Akhyar meminta tinjauan UI/UX ("sepertinya bawaan template"), lalu menyetujui butir 1, 2, dan 5 (17.39 WIB).
Dikerjakan di branch `ui-v0.3`; `main` dan production tidak berubah.

- **Beranda**: penggeser dulu/kini (geser jari, keyboard lewat slider tersembunyi, goyang kecil sekali sebagai
  isyarat), tombol **Mulai jelajah**, tiga langkah bergambar, kartu situs bernomor dengan lencana "1898 → kini".
  Foto kini Kesawan dari mahasiswa belum ada; sementara sisi kanan memakai garis tepi foto lama dan berlabel
  "Garis bantu di kamera". Cukup taruh `public/kini/kesawan-selatan.jpg` untuk menggantinya.
- **Dwibahasa ID/EN**: `src/data/teks.js` (antarmuka) dan bagian `en` per situs (terjemahan, tanpa fakta baru).
  Pilihan disimpan di localStorage, kunjungan pertama mengikuti bahasa peramban, `<html lang>` ikut berubah.
- **Kamera**: layar penuh, bingkai seukuran foto lama dengan area luar diredupkan, mode baru **Garis tepi**
  (Sobel di canvas, `src/lib/garisTepi.js`), grid 3×3, rana bulat 76 px, panel bawah bisa disembunyikan,
  petunjuk sekali saat pertama dibuka. Izin ditolak: kontrol disembunyikan, tampil langkah pemulihan + galeri.
  Kartu kini memotong persis isi bingkai yang terlihat (`potonganTerlihat` di `src/lib/kartu.js`).
- **Identitas**: huruf judul Fraunces (OFL) di-bundle dari npm, tanpa CDN; logo bingkai terbelah; token warna.
- Uji: lebar 375 px dan 1280 px; kamera disimulasikan dengan `canvas.captureStream` karena panel peramban
  memblokir kamera (uji kamera asli tetap perlu di ponsel). Tidak ada galat konsol.
- Galat yang ditemukan dan diperbaiki saat uji: logo terlipat dua baris di 375 px; bingkai kamera 20 px lebih
  lebar dari layar (ukuran area terhitung dengan padding); hero terpotong di desktop.
- Deploy preview `vjenis5xa8` berhasil (8.9 s): https://preview-h535--medan-dulu-kini.amplify.app.
  Bukti: `bukti/12*-sebelum-*.jpg`, `bukti/13*-*.jpg` (gambar, tidak ikut repo), `bukti/13l-deploy-preview-ui-v03.txt`.
- Production menunggu "ya" dari Akhyar.

## 20 Des 2026: titik aman + "Atur foto lama"

Akhyar mencatat bahwa titik asli foto Kesawan ada di tengah jalan, lalu menyetujui usulan 1–3 ("kerjakan", 17.06 WIB).

- **Keselamatan**: petunjuk kamera kini "Cari titik aman terdekat ... Jangan berdiri di badan jalan" (muncul sekali saat
  kamera pertama dibuka). Situs dengan `titikDiJalan: true` (dua foto Kesawan) menampilkan kotak "Utamakan
  keselamatan" di halaman situs dan peringatan singkat di panel kamera, termasuk saran memotret pagi hari.
  Kolom baru `titikAman` per situs (masih `null`) untuk diisi dari survei mahasiswa.
- **Atur foto lama**: di kamera, foto lama bisa digeser (satu jari), diperbesar dan diputar (dua jari), atau lewat
  slider Ukuran (40–300%) dan Putaran (±30°); tombol Kembalikan dan Selesai. Berlaku di mode Tumpuk, Geser, dan
  Garis tepi (potongan Geser tetap tegak karena dipasang di wadah terpisah).
- **Kartu**: panel KINI menggambar kamera dengan transformasi kebalikan (`gambarKini` di `src/lib/kartu.js`), jadi
  kedua panel tetap sejajar seperti di layar. Bila foto lama diatur, kartu memuat label jujur "Foto kini diambil dari
  titik aman di dekat titik asli" (ID/EN).
- Uji 375 px dengan kamera simulasi; gerakan diuji dengan event pointer sintetis (geser 30 px = 8,45%, cubit 100→130 px
  = 130%, putar 5°). Galat yang ditemukan: halaman crash saat membuka Atur (pegangan dipakai sebelum dideklarasikan),
  sudah diperbaiki.
- Deploy preview `eaidh7hac3` berhasil (6.6 s). Bukti: `bukti/14a`–`14e` (gambar), `bukti/14f-deploy-preview-titik-aman.txt`.
- Production menunggu "ya, production v0.3".

## 20 Des 2026: cek kesiapan uji lapangan mahasiswa

Akhyar bertanya apakah app sudah bisa diuji 7 mahasiswa (18.49 WIB). Pemeriksaan di URL preview:

- Preview menjalankan bundel yang sama dengan build lokal dari commit terbaru.
- Beranda 1,28 MB, termuat 0,7 detik; 7 foto lama dari file lokal (bukan cadangan IIIF).
- Kelima halaman situs memuat foto; catatan keselamatan hanya di dua situs Kesawan.
- Kamera di 360x640: Tumpuk, Geser, Garis tepi, Atur foto lama + Kembalikan, kartu 1920 px, izin ditolak (pesan pemulihan + galeri), jalur foto dari galeri. Konsol tanpa galat.
- **Masalah ditemukan**: saat ponsel dimiringkan (mendatar, mis. 740x360), panel menutupi layar, bingkai foto lama
  mengecil menjadi 0 dan tombol rana terpotong. Diperbaiki dengan tata letak dua kolom khusus layar mendatar pendek
  (`@media (orientation: landscape) and (max-height: 540px)`): bingkai di kiri, panel di kanan, hanya isi panel
  yang bergulir sehingga rana selalu terlihat; kartu hasil dibatasi tingginya agar tombol Unduh terlihat.
  Diuji di 740x360, 667x375, 844x390; tampilan tegak 375x812 tidak berubah.
- Deploy preview `u9fn9m1c83`. Bukti: `bukti/15a`–`15d` (gambar), `bukti/15e-deploy-preview-mendatar.txt`.
- Belum bisa diuji di sini (perlu ponsel asli): izin kamera Safari iOS, cubit dua jari, tombol Bagikan (Web Share),
  unduhan kartu di iOS, kamera belakang yang dipilih otomatis.

## 20 Des 2026: persiapan uji lapangan, perubahan ditunda

- Uji lapangan oleh 9 mahasiswa (semua Android/Chrome) dalam 2 kelompok: (1) Kesawan + Balai Kota/Javasche Bank,
  (2) Masjid Raya + Istana Maimun. Mulai 09.00 WIB di lokasi, Grab difasilitasi Akhyar (anggaran Rp 200.000).
- Usulan perbaikan sebelum rekaman (momen jepret, layar tetap menyala, jejak 2/5 situs, meter kecocokan) dibahas;
  keputusan Akhyar (19.25 WIB): **abaikan perubahan, tunggu data dari mahasiswa**. Preview tetap ``u9fn9m1c83``.
- Tidak ada deploy preview 08.00–12.30 WIB pada hari uji.
- Setelah data masuk: foto hero Kesawan, isi ``titikAman``, perbaikan bug, lalu usulan bagian "Hasil dari lapangan".

## 22 Des 2026: rencana submit disetujui

- Akhyar menyetujui rencana kerja (07.25 WIB): target **submit Jumat 8 Jan 2027**; batas resmi 16 Jan 2027 14.59 WIB.
- Mahasiswa sudah kembali dari lapangan; tidak ada kunjungan ulang (biaya). Gunakan data yang ada.
- Folder Drive pengumpulan: akses link kini Editor, tetapi subfolder ``1_Kesawan_BalaiKota`` dan ``2_Masjid_Istana``
  masih kosong saat dicek (07.30 WIB).
- Akhyar (07.26 WIB): mahasiswa setuju (izin pemakaian foto/video dan nama sebagai kontributor).
- Cadangan foto "kini" bila foto mahasiswa tidak tersedia: Wikimedia Commons ``File:Kesawan_street.jpg``
  (Ben Bland, 2013, CC BY 2.0), menunggu persetujuan Akhyar.

## 22 Des 2026: hasil uji lapangan masuk ke app

Akhyar: "kegiatan mahasiswa sudah dilakukan ... lakukan rekomendasi kamu selanjutnya" dan "ya setuju lanjutkan" (07.28 WIB),
untuk preview saja. Kartu dari Drive (diunggah 21 Des oleh akun mahasiswa) disalin ke ``lapangan/`` (tidak di-commit).

- **Hero beranda** kini Balai Kota & Javasche Bank: foto 1898 vs panel KINI kartu mahasiswa (rasio panel 1,651 = rasio
  foto lama 1,653, jadi sejajar). Empat plat nomor disamarkan. ``public/kini/balai-kota-lama.jpg`` 900x545, 119 KB.
- **Bagian "Hasil uji lapangan"**: 4 kartu (Balai Kota, Kesawan utara, Masjid Raya, Istana Maimun), kredit
  "mahasiswa UNPAB, Kelompok 1/2" (nama menyusul). Wajah dua pengunjung dan orang lain di kartu Masjid Raya serta plat
  nomor disamarkan. Versi kecil 760 px (37–64 KB) lewat ``srcset``, versi 1280 px saat diketuk.
- **Istana Maimun**: catatan "Kondisi terkini: sedang direnovasi (Desember 2026)", ID/EN.
- **Kesawan selatan**: kartu mahasiswa memperlihatkan jalan samping yang sempit, bukan jalan utama; petunjuk titik berdiri
  diperjelas (jalan utama lebar, dekat persimpangan, patokan gedung berserambi tiang di kiri dan gedung sudut di kanan).
  Kartu ini tidak dipakai di galeri.
- Uji 360 px dan desktop, ID dan EN, konsol tanpa galat.
- Deploy preview sempat tertunda karena sesi AWS SSO kedaluwarsa (exit 253). Akhyar login ulang sendiri, lalu deploy
  **qtrnitxcjc** berhasil (preview, 6,5 dtk, HTTP 200). Cek di URL preview, 360 px: hero "Now · 2026", 4 kartu galeri
  termuat (versi kecil), catatan Istana dan petunjuk Kesawan selatan tampil, konsol tanpa galat. Production tidak disentuh.
- PDF panduan mahasiswa ternyata ikut ter-commit (0cdd9d4) dan memuat tautan ke folder Drive mahasiswa. Dilepas dari repo
  (b154721, tanpa menulis ulang riwayat; salinan lokal tetap ada), ``panduan/*.pdf`` masuk ``.gitignore``. File itu masih
  ada di riwayat Git publik, jadi akses folder Drive perlu dibatasi oleh Akhyar.
- Bukti: ``bukti/16a``–``16d`` (lokal), ``16e`` (log deploy), ``16f`` (preview live, 360 px).

## 22 Des 2026: temuan uji lapangan, foto kini asli tidak tersimpan

Akhyar meneruskan balasan mahasiswa: foto aslinya tidak tersimpan, karena mereka hanya mengunduh kartu perbandingan.
App memang hanya menyimpan kartu, dan itu baru terlihat saat dipakai orang lain di lapangan (bahan "aha" untuk artikel).

- Layar hasil kini punya tombol sekunder **"Simpan foto kini saja" / "Save today's photo only"**, di samping Unduh/Bagikan.
  Tombol ini mengunduh bingkai kamera (atau foto galeri) apa adanya dengan resolusi penuh sumbernya, JPEG 0,92,
  nama file ``medan-dulu-kini_<situs>_<tanggal>_kini.jpg``. Foto digambar ulang lewat kanvas, jadi metadata GPS dari foto
  galeri ikut terbuang. Tata letak lain tidak berubah.
- Uji (kamera tiruan 1920x1080): file 1920x1080 image/jpeg, nama file benar. Tombol muat di 360x740 dan mendatar 740x360
  (bawah tombol 341 px < 360), ID dan EN, konsol tanpa galat.
- Deploy preview **fb59ah1u71** berhasil (HTTP 200). Production tidak disentuh.
- Foto kini di beranda tetap memakai potongan kartu mahasiswa.
- Bukti: ``bukti/17a``–``17c`` (screenshot), ``17d`` (log deploy).

## 22 Des 2026: v0.3 naik ke production

Akhyar: "ya naikkan" (08.10 WIB), jawaban atas pertanyaan apakah preview hasil uji lapangan boleh dinaikkan ke production.
Samaran wajah dan plat nomor di hero dan empat kartu sudah dicek sebelumnya (bukti 16).

- Deploy **i93akxihto** ke production dari commit 814c96f (branch ui-v0.3): berhasil, HTTP 200.
- Cek https://medan-dulu-kini.amplify.app: bundel sama dengan build lokal (index-BXVmJN_C.js).
  - 360 px, ID: hero "Kini · 2026", 4 kartu galeri termuat, catatan "Kondisi terkini" di Istana Maimun.
  - Kamera (tiruan) menghasilkan kartu, dengan tombol Unduh / Simpan foto kini saja / Foto ulang.
  - Desktop, EN: "From the field test" dan kartu tampil.
  - Konsol tanpa galat.
- Branch main disamakan dengan versi live: Akhyar memilih "Ya, gabung ke main" (kartu keputusan, 08.14 WIB).
  ui-v0.3 digabung lurus (fast-forward) ke main dan di-push, tanpa menulis ulang riwayat.
- Bukti: ``bukti/18a`` (log deploy), ``18b``–``18d`` (screenshot).

## 22 Des 2026: kredit nama mahasiswa

Akhyar mengirim nama per kelompok (08.15 WIB). Izin pemakaian dan kredit nama sudah ia konfirmasi pukul 07.26 WIB.
Yang dipakai hanya nama depan, tanpa NIM atau email.

- Galeri "Hasil uji lapangan" kini menyebut pembuat tiap kartu:
  - Balai Kota: Zaki
  - Kesawan utara: Izzat, Fahdi
  - Masjid Raya: Febry, Bintang, Rian
  - Istana Maimun: Zaki, Febry
- Paragraf pembuka galeri menyebut delapan nama. Kata "sembilan" dihapus karena daftar berisi 8 nama unik
  (Zaki ada di dua kelompok).
- Halaman Tentang punya bagian baru "Kontributor uji lapangan" (ID/EN), termasuk Kesawan selatan (Monica, Akbar),
  dengan keterangan lisensi CC BY 4.0.
- Deploy preview **pj0n2kood7** berhasil. Cek 360 px ID dan EN tanpa galat.
- Akhyar: "ya naikkan kredit ke production" (08.18 WIB). Deploy production **dis69oxnwk** berhasil (HTTP 200).
  Halaman Tentang di production menampilkan "Field test contributors" dengan kelima situs.
- Branch main disamakan lagi (fast-forward).
- Bukti: ``bukti/19a`` (log deploy preview), ``19b`` (screenshot), ``19c`` (log deploy production).

## Berikutnya

- [ ] Deploy preview lewat Kiro + skill aws-amplify (lihat `PANDUAN-LANGKAH.md`, bagian B).
- [ ] Deploy production, catat URL publik di sini.
- [ ] Hubungkan repo GitHub (`aws amplifygen3 app edit --git . --git-branch main`) setelah repo dibuat.

## 22 Des 2026: tahun foto "awal 1900-an", demo interaktif, perbaikan kecil (preview)

Akhyar setuju (13.54 WIB) tiga perbaikan berikut dikerjakan di preview; production menunggu "ya" berikutnya.
Branch `demo-tahun-v0.4` (dari `ui-v0.3`).

- **Tahun foto.** Katalog Rijksmuseum menulis "in or before 1898" untuk album Kleingrothe (RP-F-AA3189-*), tetapi
  lembar Balai Kota memuat Balai Kota Lama (1908–1909, C. Boon) dan De Javasche Bank (1909–1910, Ed. Cuypers);
  Roots.gov.sg memberi c.1900–1915. Empat situs album itu kini "awal 1900-an" / "early 1900s", dengan catatan singkat
  di halaman situs (`catatanTahun`). Cerita Balai Kota dan pertanyaan "Bantu kami memastikan" diperbarui. Masjid Raya
  tetap memakai tanggal katalognya sendiri (1900–1920). Kartu uji lapangan tetap apa adanya (label "1898" bawaan app
  saat itu), dengan catatan di lightbox.
- **Keterangan hero** diringkas: "Balai Kota & Javasche Bank · foto arsip & Desember 2026 · Foto kini: mahasiswa UNPAB";
  sumber, lisensi, plat disamarkan, dan catatan tahun pindah ke "Info". Foto kini di slider punya alt text.
- **Demo interaktif** (`#/demo`, `#/demo/<id>`): tombol beranda "Coba demo · Tanpa kamera, tak perlu di Medan".
  Foto kini dari kartu uji lapangan (label dipotong, wajah dan plat sudah disamarkan; `public/kini/demo/`) menggantikan
  kamera di komponen kamera yang sama (Tumpuk/Geser/Garis tepi, Atur foto lama, jepret, kartu). Pita "Mode demo:
  memakai foto uji lapangan"; kartu demo bertanggal 21 Des 2026 dan bercatatan "Mode demo".
- **Perbaikan kecil:** tombol bahasa 44×44 px (header 360 px tetap muat); galeri "Hasil uji lapangan" dibuka di
  lightbox dalam app (nama situs, kontributor, sebelum/berikut, Esc/panah, "Coba di lokasi ini", "Coba demo situs ini");
  judul "Jelajahi 5 sudut bersejarah" / "Explore 5 historic views".
- **Video:** naskah baris 01 jadi "…over a century ago"; video panduan narator v2 dan `narasi-EN-v2.txt` di Drive
  pribadi Akhyar.
- **Uji:** 360 px dan 1280 px, ID dan EN, lokal dan URL preview: tanpa galat/peringatan konsol, tanpa gulir samping,
  lightbox buka/pindah/tutup, demo sampai kartu jadi. Deploy preview **zfox7lnoyd** berhasil (5,5 dtk, HTTP 200).
  Bukti 20a–20d.

## 22 Des 2026: demo + tahun foto naik ke production

Akhyar: "ya production, ya push" (14.48 WIB), atas laporan preview demo-tahun-v0.4.
- Deploy production **m8ytdiamwf** berhasil (6,5 dtk, HTTP 200), commit d48c826. Bukti 21a.
- Cek di https://medan-dulu-kini.amplify.app: 360 px dan 1280 px, ID dan EN, tanpa galat konsol, tanpa gulir samping,
  lightbox, demo sampai kartu jadi, halaman situs dengan catatan tahun. Satu percobaan pertama desktop ID sempat
  time-out saat memuat (jaringan); diulang dan lolos semua. Bukti 21b.
- Branch `demo-tahun-v0.4` di-push ke GitHub (tidak digabung ke main).

## 26 Des 2026: foto demo ter-zoom di laptop (branch fix-demo-fit)

Laporan Akhyar: di mode demo pada laptop, foto kini tampak ter-zoom dan tidak utuh.
- Penyebab: foto galeri/demo memakai `object-fit: cover` ke **seluruh layar**. Di layar lebar foto diperbesar mengikuti
  layar, jadi bingkai hanya memuat ±35–40% foto (Masjid Raya 15%) pada 1366×768. Di ponsel 360 px pun sama.
- Perbaikan (commit 8da6a4a): foto diskalakan "cover" terhadap **bingkai** dan dipusatkan di bingkai; sisa foto tetap
  tampak redup di sekeliling bingkai. Kini 82–93% foto berada di dalam bingkai (sisanya karena rasio foto lama berbeda),
  sama di 1366, 1920 dan 360 px. Kartu hasil memakai bagian yang sama. Kamera sungguhan tidak berubah.
- Uji lokal 1366×768 (ID), 1920×1080 (EN), 360 px (ID): Tumpuk, Geser, Garis tepi, kartu; tanpa galat konsol.
  Bukti 22a (sebelum/sesudah), 22b (mode + kartu), 22c (360 px).
- Deploy preview tertunda: sesi login AWS kedaluwarsa (bukti 22d). Menunggu Akhyar login ulang.
