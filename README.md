# Vivadium Marketplace

Mini Project **Full Stack Web Development – React** (Case Study: Marketplace). Aplikasi marketplace frontend yang menggunakan [Fake Store API](https://fakestoreapi.com) untuk katalog produk dan data pengguna.

- **Repository:** [GungVitzzz/Assignment-Day-30](https://github.com/GungVitzzz/Assignment-Day-30)
- **Pengembang:** Muhamad Agung Al Avit

## Fitur

- Katalog produk dengan filter kategori dan rentang harga, serta pagination.
- Detail produk dengan informasi harga, kategori, deskripsi, dan rating.
- Form tambah dan ubah produk, serta hapus produk dengan konfirmasi.
- Login menggunakan Fake Store API. Token disimpan di `sessionStorage`.
- Halaman daftar dan detail pengguna dilindungi autentikasi; pengguna dapat logout.
- Tampilan responsif, loading/error states, dan validasi respons API.

## Teknologi

| Teknologi                        | Penggunaan                     |
| -------------------------------- | ------------------------------ |
| React 19                         | UI berbasis komponen dan state |
| Vite 8                           | Development server dan build   |
| Tailwind CSS 4                   | Styling                        |
| React Router 7                   | Routing halaman                |
| `@base-ui/react`                 | Primitive untuk komponen UI    |
| `class-variance-authority`, `cn` | Variasi dan penggabungan class |
| ESLint                           | Pemeriksaan kode               |

## Sumber Data API

Base URL: `https://fakestoreapi.com`

| Method   | Endpoint               | Penggunaan                 |
| -------- | ---------------------- | -------------------------- |
| `POST`   | `/auth/login`          | Login dan memperoleh token |
| `GET`    | `/products`            | Memuat katalog produk      |
| `GET`    | `/products/categories` | Memuat kategori filter     |
| `GET`    | `/products/{id}`       | Memuat detail produk       |
| `POST`   | `/products`            | Menambahkan produk         |
| `PUT`    | `/products/{id}`       | Mengubah produk            |
| `DELETE` | `/products/{id}`       | Menghapus produk           |
| `GET`    | `/users`               | Memuat daftar pengguna     |
| `GET`    | `/users/{id}`          | Memuat detail pengguna     |

Request ke endpoint pengguna menyertakan token autentikasi sebagai Bearer token.

## Struktur Proyek

```text
public/asset/              Aset gambar dan ikon
src/
├── components/
│   ├── auth/              ProtectedRoute
│   ├── catalog/           Katalog, filter, form, kartu, dan pagination
│   ├── layout/            Header, footer, dan container
│   ├── ui/                Komponen UI
│   └── users/             Grid pengguna
├── context/               Context autentikasi
├── data/                  Data dan konfigurasi tampilan
├── hooks/                 Logika katalog, produk, dan pengguna
├── lib/                   Validator dan helper
├── pages/                 Halaman aplikasi
├── App.jsx                Routing dan layout utama
├── main.jsx               Entry point React
└── index.css              Style global
```

## Menjalankan Aplikasi

**Prasyarat:** Node.js `^20.19.0` atau `>=22.12.0` dan npm.

```bash
git clone https://github.com/GungVitzzz/Assignment-Day-30.git
cd Assignment-Day-30
npm install
npm run dev
```

Buka URL yang ditampilkan Vite, biasanya `http://localhost:5173`.

| Perintah          | Fungsi                                    |
| ----------------- | ----------------------------------------- |
| `npm run dev`     | Menjalankan development server            |
| `npm run lint`    | Memeriksa kode dengan ESLint              |
| `npm run build`   | Membuat build production di `dist/`       |
| `npm run preview` | Menjalankan build production secara lokal |

## Catatan

- Fake Store API adalah API latihan. Perubahan dari request `POST`, `PUT`, dan `DELETE` tidak disimpan permanen oleh server; katalog diperbarui di state aplikasi dan akan kembali ke data API setelah halaman dimuat ulang.
- Filter harga berjalan di browser setelah produk dimuat; perubahan kategori memuat produk dari endpoint kategori API.
- Commit chore: initial commit from marketplace layout, feat: add product detail page dan added: README.md file merupakan kata-kata commit dari saran AI

## Link Pengumpulan

Link repo github: https://github.com/GungVitzzz/Assignment-Day-30/tree/improvement
Link Deployment: https://marketplace-catalog-product.netlify.app

Maaf sebelumnya mas untuk pembuatan assignment day 40 ini saya lakukan di repo github day 30 yang mana belum dilakukan deploy jadi link deploynya belum mencakup perubahan dari lighthousenya. Maaf mas karena baru tau setelah pengumpulan tugasnya
