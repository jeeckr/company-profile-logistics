# Company Profile Logistics (Demo)

Website company profile untuk perusahaan logistik / forwarding kargo internasional **fiktif** bernama **Delta Harbor Logistics**.

Project ini adalah **demo frontend-only**: tidak ada backend, database, atau API asli. Semua data (negara, tarif, jadwal, FAQ, nomor resi) berasal dari data dummy yang dibuat di dalam kode. Seluruh nama perusahaan, logo, gambar, kontak, dan teks bersifat fiktif.

> Dibuat sebagai bagian dari portofolio. Tidak berafiliasi dengan perusahaan mana pun.

## Daftar Isi

- [Fitur](#fitur)
- [Halaman](#halaman)
- [Teknologi](#teknologi)
- [Prasyarat](#prasyarat)
- [Instalasi](#instalasi)
- [Menjalankan di Local](#menjalankan-di-local)
- [Mencoba Fitur Demo](#mencoba-fitur-demo)
- [Perintah yang Tersedia](#perintah-yang-tersedia)
- [Struktur Folder](#struktur-folder)
- [Bagaimana Data Dummy Bekerja](#bagaimana-data-dummy-bekerja)
- [Konfigurasi](#konfigurasi)
- [Deploy](#deploy)
- [Catatan](#catatan)

## Fitur

- **Landing page** berisi layanan unggulan, metode pengiriman, cuplikan tracking, jadwal, dan testimoni pelanggan.
- **Lacak paket** berdasarkan nomor resi, lengkap dengan QR code, detail isi paket, dan riwayat pengiriman.
- **Cek tarif** pengiriman berdasarkan negara tujuan (paket dan peti/crate, beserta biaya tambahan).
- **Cek jadwal** pengiriman berdasarkan negara tujuan dan mitra (forwarder).
- **FAQ** per kategori, **Syarat & Ketentuan**, dan **Kebijakan Privasi**.
- **Dua bahasa**: Inggris dan Indonesia (pilih lewat menu bahasa di navbar).
- **Responsif** untuk desktop, tablet, dan ponsel.

## Halaman

| URL | Keterangan |
|---|---|
| `/` | Beranda |
| `/track-package` | Lacak paket |
| `/check-rates` | Cek tarif |
| `/check-schedule` | Cek jadwal |
| `/login` | Login (akun demo) |
| `/faq` | Daftar kategori FAQ |
| `/faq/:id` | Daftar pertanyaan dalam satu kategori |
| `/term-and-condition` | Syarat & Ketentuan |
| `/privacy-and-policy` | Kebijakan Privasi |

## Teknologi

| Kebutuhan | Teknologi |
|---|---|
| Framework UI | React 18 + TypeScript |
| Build tool | Vite 5 |
| Routing | React Router 7 |
| Komponen UI | Material UI (MUI) 7 + Emotion |
| Styling | Tailwind CSS 4 dan CSS kustom |
| Data fetching | SWR + Axios (dengan mock adapter) |
| Form | React Hook Form |
| Multi bahasa | i18next + react-i18next |
| Animasi | React Spring, Framer Motion, Swiper |
| Notifikasi | SweetAlert2 |
| Linting | ESLint |

## Prasyarat

- [Node.js](https://nodejs.org/) versi **18 atau lebih baru** (disarankan 20+)
- npm (sudah termasuk bersama Node.js)

Cek versi yang terpasang:

```bash
node -v
npm -v
```

## Instalasi

```bash
# 1. Clone repository
git clone https://github.com/<username>/company-profile-logistics.git
cd company-profile-logistics

# 2. Pasang dependency
npm install
```

Tidak perlu membuat file `.env`. Demo ini langsung bisa dijalankan setelah `npm install`.

## Menjalankan di Local

```bash
npm run dev
```

Buka <http://localhost:5173> di browser. Perubahan pada kode akan langsung tampil (hot reload).

## Mencoba Fitur Demo

Karena tidak ada backend, gunakan data berikut untuk mencoba setiap fitur:

| Fitur | Cara mencoba |
|---|---|
| Lacak paket | Masukkan nomor resi **`DH-DEMO-001`** (paket biasa) atau **`DH-DEMO-002`** (peti/crate). Nomor lain akan menampilkan pesan "tidak ditemukan". |
| Cek tarif | Pilih salah satu dari 12 negara tujuan, lalu klik **Check Rates**. Harga berbeda untuk tiap negara. |
| Cek jadwal | Pilih negara, lalu pilih mitra (forwarder), lalu klik **Check Schedule**. Tanggal jadwal dibuat relatif terhadap hari ini, sehingga selalu terlihat segar. |
| Ganti bahasa | Gunakan pilihan bahasa di pojok kanan atas navbar. |

## Perintah yang Tersedia

| Perintah | Fungsi |
|---|---|
| `npm run dev` | Menjalankan development server |
| `npm run build` | Cek tipe TypeScript lalu build production ke folder `dist/` |
| `npm run preview` | Menjalankan hasil build secara lokal untuk dicek |
| `npm run lint` | Menjalankan ESLint |

## Struktur Folder

```
company-profile-logistics/
├── public/
│   ├── locales/            File terjemahan (en.json, id.json)
│   ├── logo.svg            Logo fiktif
│   ├── bg-hero.svg         Latar hero
│   └── bg-cta.svg          Latar bagian promosi
├── src/
│   ├── assets/             Gambar dan ilustrasi (semuanya buatan sendiri, SVG)
│   ├── components/         Komponen UI yang dipakai ulang (hero, form, tabel, dll)
│   ├── constants/          Konfigurasi dan konstanta
│   ├── helpers/            Fungsi bantu (format tanggal, angka, bahasa)
│   ├── hooks/              Custom hooks
│   ├── layouts/            Layout utama, navbar, footer, dan router
│   ├── lib/
│   │   ├── axios-instance/ Instance Axios yang memakai mock adapter
│   │   ├── mock-api/       Data dummy dan penjawab request palsu
│   │   ├── material-ui/    Tema MUI
│   │   └── swr/            Helper SWR
│   ├── modules/            Bagian-bagian halaman (home, track-package, check-rate, dst)
│   ├── pages/              Halaman untuk router
│   ├── services/           Hook dan tipe untuk setiap endpoint
│   ├── styles/             CSS global
│   └── types/              Tipe TypeScript bersama
├── index.html
├── vite.config.ts
└── package.json
```

## Bagaimana Data Dummy Bekerja

Kode aplikasi tetap memanggil "API" seperti biasa lewat hook di `src/services/*`. Bedanya, Axios dipasangi **mock adapter** (`src/lib/mock-api/index.ts`) yang mencegat setiap request dan menjawabnya dari data di `src/lib/mock-api/data.ts`. Tidak ada request jaringan yang keluar.

Endpoint yang disimulasikan:

| Endpoint | Isi |
|---|---|
| `GET /country` | Daftar negara tujuan |
| `GET /frontend/transhipper/filter-country` | Mitra per negara |
| `GET /frontend/check-rates` | Tarif paket dan peti |
| `GET /frontend/other-charge` | Biaya tambahan |
| `GET /frontend/check-schedule` | Jadwal pengiriman |
| `GET /frontend/track-package` | Data pelacakan (hanya `DH-DEMO-001` dan `DH-DEMO-002`) |
| `GET /faq`, `GET /faq-category` | FAQ |
| `GET /term-and-condition`, `GET /privacy-and-policy` | Dokumen legal |
| `GET /frontend/social-media/*` | Tautan media sosial (diarahkan ke `#`) |

### Mengubah data dummy

Edit `src/lib/mock-api/data.ts`, misalnya untuk menambah negara, mengubah harga dasar, atau menambah nomor resi.

### Memakai backend sungguhan

1. Buka `src/lib/axios-instance/index.ts`.
2. Hapus baris `adapter: mockAdapter`.
3. Ganti `baseURL` dengan URL API kamu (sebaiknya lewat environment variable).

## Konfigurasi

Demo ini tidak membutuhkan secret, API key, atau URL API. Satu-satunya variabel yang opsional ada di `.env.example`:

| Variabel | Default | Fungsi |
|---|---|---|
| `VITE_SITE_URL` | `http://localhost:5173` | URL situs untuk metadata SEO |

Untuk memakainya, salin `.env.example` menjadi `.env`. File `.env` sudah masuk `.gitignore`.

## Deploy

Hasil build adalah situs statis, jadi bisa di-host di Netlify, Vercel, Cloudflare Pages, GitHub Pages, atau layanan sejenis.

```bash
npm run build
```

Pengaturan umum:

- **Build command:** `npm run build`
- **Publish directory:** `dist`
- **SPA fallback:** arahkan semua path ke `/index.html` (wajib karena memakai React Router).

Contoh `netlify.toml`:

```toml
[build]
  command = "npm run build"
  publish = "dist"

[[redirects]]
  from = "/*"
  to = "/index.html"
  status = 200
```

## Catatan

- Seluruh isi website hanya untuk keperluan demo dan portofolio.
- Logo, ilustrasi, dan avatar dibuat sendiri dalam format SVG. Tidak ada aset milik pihak lain.
- Testimoni, nama, alamat, nomor telepon (`+1 555-010-0199`), dan email (`hello@example.com`) bersifat fiktif.
