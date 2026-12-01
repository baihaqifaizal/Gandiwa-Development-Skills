# Caching: KV

Dibaca bersama `caching/_base.md`. Cakupan: Cloudflare KV dan penyimpanan kunci-nilai sejenis.

## 1. Satu kunci satu nilai

KV tidak mendukung query. Semua baca lewat kunci yang sudah diketahui. Butuh filter atau urutan? KV bukan tempatnya.

## 2. Konsistensi lambat

Perubahan cache tidak langsung terlihat di semua lokasi edge. Jangan memakai KV untuk data yang harus akurat setelah ditulis: saldo, stok, status ujian.

## 3. TTL panjang, invalidasi manual

Masa berlaku dibuat panjang, kunci dihapus saat data berubah.

## 4. Hapus per prefix

KV tidak punya hapus berdasarkan prefix. Simpan daftar kunci per entitas, atau rancang kunci supaya cukup satu kunci per perubahan. Jangan mendaftar semua kunci setiap menulis.

## 5. Data per pengguna

Kalau harus di-cache, masukkan id pengguna ke kunci.

## 6. Larangan

- Objek besar. Batas nilai jauh lebih kecil daripada R2.
- KV sebagai database utama.
- Membaca KV di dalam perulangan.
- Data yang berubah setiap beberapa detik.
