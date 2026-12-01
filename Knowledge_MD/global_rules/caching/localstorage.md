# Caching: localStorage

Dibaca bersama `caching/_base.md`. Cakupan: `localStorage`, `sessionStorage`, dan cookie.

## 1. Batas ukuran

Sekitar 5 MB per domain, dan sinkron: menulis data besar memblokir tampilan. Di atas beberapa ratus kilobyte, pakai IndexedDB.

## 2. Yang boleh disimpan

| Boleh | Jangan |
| :--- | :--- |
| preferensi tampilan: tema, bahasa, kolom tersembunyi | token sesi yang bisa mencuri akun |
| draf formulir yang belum dikirim | data pribadi pengguna lain |
| penanda terakhir dibuka | hasil query yang bisa basi berbahaya |

`localStorage` bisa dibaca JavaScript mana pun di halaman, termasuk skrip pihak ketiga. Cookie `httpOnly` lebih aman untuk sesi.

## 3. Selalu JSON dan bertipe

```ts
type Stored<T> = { versi: number; data: T }
```

Periksa versi saat membaca. Versi lama: buang dan mulai ulang. Jangan mempercayai bentuk data lama.

## 4. Tangani kuota penuh

Bungkus penulisan dengan `try/catch`. Kalau gagal, hapus data lama yang tidak penting, jangan gagal diam-diam.

## 5. Bersihkan saat keluar

Logout wajib menghapus seluruh penyimpanan milik sesi itu.

## 6. Larangan

- Objek besar atau berkas biner.
- Data yang sama dengan state di memori tanpa alasan.
- Kunci tanpa prefix project.
- JSON yang strukturnya berubah tanpa nomor versi.
