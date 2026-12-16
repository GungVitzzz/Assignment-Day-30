# Performance Report

## Kondisi awal

| Item                  | Nilai                                               |
| --------------------- | --------------------------------------------------- |
| Branch                | improvement                                         |
| Commit awal           | a8c5f06                                             |
| Route                 | /                                                   |
| Aksi pengguna         | login sebagai admin, lalu membuka halaman katalog   |
| Browser               | 150.0.7871.182                                      |
| Node                  | v26.15.0                                            |
| Build dan start       | npm run build, npm run preview                      |
| Perangkat             | laptop, RAM 12GB, Windows 11                        |
| Pengaturan Lighthouse | Navigation, Mobile, Performance, Accessibility, SEO |
| Akun untuk login      | mor_2314                                            |
| Jendela               | Incognito, tidak ada ekstensi                       |

## Hasil Audit Awal

| Run      | LCP (s) | CLS   | TBT (ms) | Accessibility | SEO | Bukti                                          |
| -------- | ------- | ----- | -------- | ------------- | --- | ---------------------------------------------- |
| before-1 | 10.6    | 0.345 | 500      | 88            | 83  | [before-1](performance-evidence/before-1.html) |
| before-2 | 11.6    | 0     | 540      | 88            | 83  | [before-2](performance-evidence/before-2.html) |
| before-3 | 12.0    | 0.345 | 490      | 88            | 83  | [before-3](performance-evidence/before-3.html) |
| Median   | 11.6    | 0.345 | 500      | 88            | 83  |

## Masalah yang ditemukan

## Masalah yang ditemukan

| Item                             | Keterangan                                                                          |
| -------------------------------- | ----------------------------------------------------------------------------------- |
| Metrik target                    | LCP, median 11,6 s                                                                  |
| Elemen LCP                       | img.aspect-square.w-full.bg-card.object-contain p-4                                 |
| Bukti                            | Improve image delivery: hemat 2.266 KiB. Penyebab utama adalah element img          |
| Tahap terbesar di LCP breakdown: | Element Render Delay (11,140 ms)                                                    |
| Penyebab                         | Gambar produk yang sudah selesai diunduh tertahan sampai akhirnya tampil di browser |
| Dampak                           | layar kosong dalam waktu yang lama walaupun koneksi internet pengguna bagus         |

## Perbaikan yang diterapkan

## Hasil audit akhir

## Perbandingan
