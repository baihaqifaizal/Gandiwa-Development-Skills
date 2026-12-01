# Stack: Node.js

Cakupan: server Node.js, Express/Fastify, CLI, worker, library npm. Aturan umum di `Global.md`; kalau bentrok, aturan universal menang.

## 1. Satu entry point

Satu tempat menyusun semuanya: baca konfigurasi, siapkan dependency, pasang rute, mulai mendengarkan. Berkas lain hanya mendaftarkan diri, bukan memulai sesuatu saat diimpor.

## 2. Konfigurasi di awal, divalidasi

Semua environment dibaca sekali di awal, divalidasi, lalu diteruskan sebagai objek. Jangan membaca `process.env` tersebar. Variabel wajib yang hilang menghentikan start, bukan gagal saat dipakai.

## 3. Error tak tertangani mematikan proses

Pasang penangan untuk promise yang ditolak dan exception yang tidak tertangkap. Catat, lalu keluar dengan kode gagal.

## 4. Validasi di pinggir

Setiap request divalidasi sebelum logika: bentuk, tipe, batas panjang. Jangan mempercayai `req.body`.

## 5. Jangan memblokir event loop

Operasi berkas, kriptografi berat, kompresi, dan gambar memakai versi asinkron atau worker. Perulangan besar yang sinkron menghentikan seluruh server.

## 6. Dependency

- Kunci versi di lockfile, dan commit lockfile.
- Hindari paket untuk hal yang bisa ditulis dalam 20 baris.
- Periksa apakah paket masih dirawat.

## 7. Graceful shutdown

Tangkap sinyal berhenti, hentikan request baru, selesaikan yang berjalan, tutup koneksi database, baru keluar.

## Larangan khusus

- Jangan menyimpan state sesi di memori proses kalau lebih dari satu instans.
- Jangan memakai `console.log` untuk log produksi. Pakai logger berlevel.
- Jangan menjalankan migrasi otomatis setiap start tanpa pengaman.
