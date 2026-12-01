# Database: IndexedDB

Dibaca bersama `database/_base.md`. Untuk project yang harus jalan tanpa internet.

## 1. Satu antrean tulis

Semua operasi tulis masuk satu antrean di penyimpanan lokal, lalu dikirim saat online. Jangan menyebar logika simpan ke komponen.

| Keadaan | Arti |
| :--- | :--- |
| menunggu | belum dikirim |
| terkirim | server sudah menerima |
| gagal | sudah dicoba, belum berhasil |
| konflik | server menolak karena data lebih baru |

## 2. Baca tidak pernah ke cloud

UI membaca dari penyimpanan lokal saja. Tidak ada query cloud saat render. Sinkronisasi mengisi ulang di latar belakang.

## 3. Pemuatan pertama

Unduh data master massal, tulis dengan satu transaksi besar, tampilkan progres bertahap dengan teks jelas. Jangan menulis per baris dalam perulangan.

## 4. Ukuran dan batas

- Periksa kuota sebelum menulis berkas besar.
- Berkas biner disimpan terpisah dari data teks.
- Kuota penuh: tulis pesan jelas, jangan gagal diam-diam.

## 5. Versi skema lokal

Penyimpanan lokal punya nomor versi. Menambah object store atau indeks wajib lewat upgrade versi.

## 6. Keluar harus menghapus

Logout wajib menghapus seluruh database lokal. Tanpa itu, pengguna berikutnya melihat data yang bukan miliknya.

## 7. Konflik dan penghapusan

- Konflik dan hapus lunak mengikuti `database/_base.md` pasal 3 dan 5.
- Baris yang dihapus di server harus ikut hilang di perangkat.

## 8. Larangan

- Jangan menyimpan data yang hanya dipakai satu halaman.
- Jangan menjadikan penyimpanan lokal sebagai sumber kebenaran.
- Jangan mengandalkan `localStorage` untuk data besar; batasnya beberapa megabita.
