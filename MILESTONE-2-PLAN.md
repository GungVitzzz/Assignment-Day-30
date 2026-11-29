# Rencana Milestone 2 — User dan Authentication

Fokus: integrasi endpoint user dan login Fake Store API, termasuk akses daftar/detail user yang dilindungi token.

## Tahapan kerja

1. [x] **Tetapkan kontrak API** — gunakan `POST /auth/login`, `GET /users`, dan `GET /users/{id}`; Fake Store API tidak menyediakan endpoint register pada kontrak assignment.
2. [x] **Implementasikan login** — form username/password, status loading/error, dan penyimpanan token untuk sesi tab.
3. [x] **Lindungi halaman user** — batasi route daftar dan detail user untuk sesi yang memiliki token; arahkan pengguna yang belum login ke halaman login.
4. [x] **Tampilkan data user** — ambil daftar dan detail dari API dengan Bearer token; validasi respons dan tampilkan loading/error/empty state.
5. [x] **Verifikasi alur** — login sukses/gagal, akses daftar/detail user, logout, dan redirect diuji; halaman user di viewport 320 px tidak overflow. Lint target dan build berhasil.

## Batasan

Fake Store API hanya menyediakan simulasi login dan token; ini bukan autentikasi produksi. Fitur register tidak dibuat karena endpoint register tidak tersedia pada kontrak API yang dipilih.
