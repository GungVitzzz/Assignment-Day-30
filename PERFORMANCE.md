# Performance Report

## Kondisi Pengujian

| Item                  | Nilai                                               |
| --------------------- | --------------------------------------------------- |
| Branch                | improvement                                         |
| Commit awal           | a8c5f06                                             |
| Commit akhir          | e9fb1c9                                             |
| Route                 | /                                                   |
| Aksi pengguna         | Login sebagai admin, lalu membuka halaman katalog   |
| Akun login            | mor_2314                                            |
| Browser               | Chrome 150.0.7871.182                               |
| Node                  | v26.15.0                                            |
| Build dan start       | npm run build, npm run preview                      |
| Perangkat             | Laptop, RAM 12 GB, Windows 11                       |
| Pengaturan Lighthouse | Navigation, Mobile, Performance, Accessibility, SEO |
| Jendela               | Incognito, tanpa ekstensi                           |
| Versi Lighthouse      | 13.3.0                                              |
| Metode throttling     | Simulated throttling                                |

## Hasil Audit Awal

| Run      | LCP (s) | CLS   | TBT (ms) | Accessibility | SEO | Bukti                                          |
| -------- | ------- | ----- | -------- | ------------- | --- | ---------------------------------------------- |
| before-1 | 10.6    | 0.345 | 500      | 88            | 83  | [before-1](performance-evidence/before-1.html) |
| before-2 | 11.6    | 0     | 540      | 88            | 83  | [before-2](performance-evidence/before-2.html) |
| before-3 | 12.0    | 0.345 | 490      | 88            | 83  | [before-3](performance-evidence/before-3.html) |
| Median   | 11.6    | 0.345 | 500      | 88            | 83  |                                                |

Catatan variasi: CLS pada before-2 bernilai 0, sedangkan before-1 dan before-3 bernilai 0.345 (0.294 dari footer.mt-12 dan 0.051 dari main > section > div.mx-auto > div.min-w-0).

## Masalah yang Ditemukan

- Metrik target: LCP (median awal 11.6 s) dan TBT (median awal 500 ms).
- Elemen LCP awal: gambar produk pertama "Fjallraven - Foldsack No. 1 Backpack" (selector div.grid > article.flex > a.flex > img.aspect-square), dimuat dari host eksternal fakestoreapi.com.

Bukti 1 (Lighthouse before-1 sampai before-3):

- Insight LCP request discovery gagal pada ketiga run karena URL gambar tidak ada di HTML awal dan baru diminta setelah JavaScript berjalan.
- Insight Improve image delivery gagal pada ketiga run (estimasi hemat 2.266 KiB; gambar LCP berukuran 274 kB untuk slot tampil 378x378 px).
- Audit Forced reflow gagal pada before-1 sampai before-3.
- Rincian fase LCP:

| Run      | TTFB (ms) | Resource load delay (ms) | Resource load duration (ms) | Element render delay (ms) |
| -------- | --------- | ------------------------ | --------------------------- | ------------------------- |
| before-1 | 13        | 783                      | 341                         | 14                        |
| before-2 | 11        | 1.984                    | 489                         | 11.140                    |
| before-3 | 9         | 733                      | 277                         | 41                        |

Bukti 2 (Network DevTools, Fast 4G, cache nonaktif):

- Pada gambar LCP: TTFB 726,84 ms, Content Download 11,40 s, total 12,16 s (pembuatan koneksi sekitar 52 ms; pada pemuatan lain mencapai 27,73 s). Bukti: timing_tab.png.

Bukti 3 (Analisis bundle dan main thread):

- Dari sourcemap (npx vite build --sourcemap), paket @base-ui/react menyumbang 128.1 kB kode sumber di index-\*.js.map (slider 54.9 kB, internals 50.5 kB, checkbox 17.6 kB) dan 27.8 kB di button-\*.js.map (total 155.9 kB), belum termasuk @base-ui/utils (27.6 kB) dan @floating-ui/utils (5.7 kB).
- Pada Avoid long main-thread tasks, tugas terbesar dari kode aplikasi berasal dari blok berurutan di index-\*.js (misalnya 132 ms dan 237 ms sebelum sisa @base-ui/react dilepas dari halaman awal).

Penyebab yang dipilih:

- Gambar LCP dimuat dari host eksternal tanpa prioritas atau preload dan bersaing dengan gambar produk lain (5 gambar sekitar 1,2 MB diminta hampir bersamaan pada 797 sampai 803 ms).
- Font eksternal bersifat render-blocking, logo terlalu besar (2000x2000 px atau 1.1 MB untuk slot 40x40 px), dan ruang layout footer belum dicadangkan.
- Bundle awal memuat rute sekunder, ProductForm, dan komponen @base-ui/react (Slider, Checkbox, Button, Breadcrumb).

Dampak: area produk lambat tampil (LCP 10.6 sampai 12.0 s), layout bergeser (CLS 0.345), dan main thread terblokir (TBT 490 sampai 540 ms).

## Perbaikan yang Diterapkan

Riwayat commit (a8c5f06..e9fb1c9):

- d9f10ef: docs: add network timing evidence
- e3b5a79: feat: add accessible name to filter checkboxes
- 2990b6b: feat: add labels to price range sliders
- 0d729c6: a11y: improve button text contrast
- 8438185: perf: compress brand logo (dari 2000x2000 px / 1.1 MB menjadi 120x120 px / 5.4 kB untuk tampilan 40x40 px)
- 0e84527: perf: self-host Poppins fonts to remove render-blocking request
- 18723ae: perf: use centered slider thumb alignment to avoid forced reflow (audit Forced reflow menjadi lulus)
- 1eef3ba: perf: reserve layout space to prevent footer layout shift (menekan CLS ke 0.003)
- d3403c1 dan 18a4e33: perf: self-host resized product images
- af00917: perf: lazy load secondary routes to reduce initial bundle
- ec2a91e: perf: remove unused Geist font import and package
- 16a80a5 perf: preload LCP image and add initial catalog fallback
- e9fb1c9 perf: lazy load ProductForm and replace base-ui primitives with native elements

Optimasi bundle awal dan komponen:

- src/components/catalog/CatalogSection.jsx: memisahkan ProductForm dengan lazy() dan Suspense.
- src/components/ui/checkbox.jsx: mengganti @base-ui/react/checkbox ke input checkbox HTML native.
- src/components/ui/slider.jsx: mengganti @base-ui/react/slider ke dua input range HTML native.
- src/components/ui/breadcrumb.jsx: mengganti useRender dan mergeProps dari @base-ui/react ke cloneElement dan isValidElement bawaan React.
- src/components/ui/button.jsx: mengganti ButtonPrimitive dari @base-ui/react/button ke button HTML native.
- src/components/catalog/ProductGrid.jsx, src/components/catalog/ProductCard.jsx, dan index.html: gambar pertama memakai loading="eager", fetchPriority="high", dan preload di index.html; gambar lainnya memakai loading="lazy".
- src/data/initialProducts.js dan src/hooks/useCatalogProducts.js: menyediakan data awal lokal dan inisialisasi state langsung agar katalog tampil tanpa menunggu fetch API selesai.

Dampak bundle: total JavaScript halaman awal turun dari 362.33 kB (index 317.14 kB + button 45.19 kB, gzip 121.89 kB) menjadi 323.73 kB (gzip 106.75 kB), hemat 38.60 kB (15.14 kB gzip). Sisa @base-ui/react hanya dipakai badge.jsx di chunk lazy ProductDetailPage.

## Hasil Audit Akhir

Commit akhir: e9fb1c9

| Run     | LCP (s) | CLS   | TBT (ms) | Performance | Accessibility | SEO | Bukti                                        |
| ------- | ------- | ----- | -------- | ----------- | ------------- | --- | -------------------------------------------- |
| after-1 | 2.4     | 0.003 | 430      | 86          | 96            | 100 | [after-1](performance-evidence/after-1.html) |
| after-2 | 2.4     | 0.003 | 300      | 90          | 96            | 100 | [after-2](performance-evidence/after-2.html) |
| after-3 | 2.3     | 0.003 | 250      | 92          | 96            | 100 | [after-3](performance-evidence/after-3.html) |
| Median  | 2.4     | 0.003 | 300      | 90          | 96            | 100 |                                              |

## Perbandingan

| Metrik        | Median awal | Median akhir | Selisih          |
| ------------- | ----------- | ------------ | ---------------- |
| LCP (s)       | 11.6        | 2.4          | -9.2 s (-79.3%)  |
| CLS           | 0.345       | 0.003        | -0.342 (-99.1%)  |
| TBT (ms)      | 500         | 300          | -200 ms (-40.0%) |
| Accessibility | 88          | 96           | +8               |
| SEO           | 83          | 100          | +17              |

## Pengecekan Fungsi, Aksesibilitas, dan SEO

- Alur pengguna: pengujian manual pada breadcrumb Home, filter kategori (checkbox), slider harga dua thumb (termasuk produk termahal di ujung kanan), login/logout, tombol Edit/Delete, tombol Submit/Cancel pada form, dan halaman detail produk (Badge) berjalan normal. npm run lint lolos tanpa error.
- Aksesibilitas (96): gagal pada after-1 di audit "Touch targets do not have sufficient size or spacing" untuk elemen slider harga (input.pointer-events-none.absolute.inset-0.h-full.w-full.appearance-none.bg-transparent).
- SEO (100): lolos pada after-1 (9/9 passed audits), contohnya "Page isn't blocked from indexing".

## Kesimpulan

Seluruh metrik inti membaik dibanding kondisi awal: median LCP turun 79.3% (11.6 s ke 2.4 s), CLS turun 99.1% (0.345 ke 0.003), TBT turun 40.0% (500 ms ke 300 ms), dan median skor Performance mencapai 90.

- Variasi antar run: LCP (2.3 sampai 2.4 s) dan CLS (0.003) stabil, sedangkan TBT bervariasi antara 250 sampai 430 ms (skor Performance 86 sampai 92) akibat fluktuasi beban CPU dan main thread antar pengujian.
- Tradeoff: penggantian @base-ui/react/slider ke input range native memangkas ukuran bundle awal dan membantu menurunkan TBT, namun menurunkan skor Accessibility dari 100 (pada pengujian perantara sebelum penggantian slider) menjadi 96 karena area sentuh thumb slider terlalu kecil. Sisa unused JavaScript terutama berasal dari library inti (react-dom, react-router, dan react) yang dibutuhkan aplikasi.

## Catatan Penggunaan AI

- Cakupan bantuan AI: membaca hasil audit Lighthouse, trace Performance (Summary, Bottom-up, Avoid long main-thread tasks), dan sourcemap bundle; mengidentifikasi penyebab lambatnya LCP, CLS, forced reflow, dan tingginya TBT; memberi saran optimasi kode; serta membantu merapikan struktur laporan ini.
- Saran yang diterapkan (dilihat pada riwayat a8c5f06..e9fb1c9): perbaikan aksesibilitas (nama filter checkbox, label slider, kontras tombol), kompresi logo, self-host font Poppins, penghapusan font Geist yang tidak terpakai, penyesuaian posisi thumb slider untuk menghindari forced reflow, reservasi ruang layout footer, self-host dan resize gambar produk, preload gambar LCP serta data awal lokal, lazy loading rute sekunder dan ProductForm, serta penggantian komponen @base-ui/react (checkbox, slider, breadcrumb, button) ke elemen native atau bawaan React.
- Saran yang tidak diterapkan: tidak mengubah src/index.css, badge.jsx (sudah berada di chunk lazy ProductDetailPage), dan paket cn (src/lib/utils.js), serta menunda perbaikan minor decoding gambar kartu kedua dan ukuran eksplisit ikon header karena target skor Performance 90 sudah tercapai.
- Verifikasi mandiri: membandingkan pengukuran sebelum dan sesudah pada build produksi (npm run build dan npm run preview), memeriksa penurunan ukuran JS awal (362.33 kB ke 323.73 kB), menguji perbedaan hasil dengan dan tanpa panel DevTools (Lighthouse CLI sebagai pembanding lingkungan), menjalankan tiga audit resmi after-1 sampai after-3 di Incognito (Lighthouse 13.3.0), menjalankan npm run lint, serta menguji fungsi utama secara manual di browser.
