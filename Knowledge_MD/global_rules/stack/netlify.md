# Stack: Netlify

Cakupan: Netlify Functions, build, redirect, form, environment. Aturan umum di `Global.md`; kalau bentrok, aturan universal menang.

## 1. Fungsi terpisah dari halaman

Setiap fungsi punya berkas sendiri. Jangan menumpuk semua endpoint dalam satu fungsi besar: satu perubahan membangun ulang semuanya dan batas waktunya jadi satu.

## 2. Redirect dan rewrite

Aturan redirect di `netlify.toml`, bukan di kode. Aplikasi satu halaman butuh fallback ke `index.html`; tanpa itu, memuat ulang halaman dalam menghasilkan 404.

## 3. Build

- Perintah build dan folder hasil di `netlify.toml`, tidak hanya di dashboard.
- Build harus lulus tanpa cache, karena cache bisa menyembunyikan dependency yang hilang.

## 4. Environment

- Rahasia hanya di dashboard.
- Variabel browser wajib berprefix publik dan memang boleh dilihat.
- Variabel fungsi diakses dari `process.env` di dalam fungsi, bukan dari kode klien.

## 5. Form

Form bawaan Netlify: tambahkan penanda form dan penanganan sukses. Form sendiri: kirim ke fungsi, jangan ke dua tempat.

## Larangan khusus

- Jangan menyimpan berkas pengguna di sistem berkas fungsi.
- Jangan memakai modul native yang tidak tersedia di lingkungan build.
- Jangan mengandalkan redirect sisi klien untuk alamat yang bisa dibuka langsung.
