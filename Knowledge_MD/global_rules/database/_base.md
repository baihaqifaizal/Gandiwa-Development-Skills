# Database: dasar

Berlaku untuk semua database. Varian: `supabase.md`, `indexeddb.md`. Aturan cache di `caching/`.

## 1. Satu pintu akses

- Komponen tidak pernah query database. Query ada di service atau server action.
- Semua tulis lewat satu fungsi, bukan tersebar di komponen.
- Server adalah sumber kebenaran. Salinan lokal hanya untuk kecepatan.

## 2. Kolom jangkar

Setiap tabel berisi data pengguna wajib punya:

| Kolom | Untuk |
| :--- | :--- |
| `id` | kunci utama, jangan berubah |
| `created_at` | urutan pembuatan, dasar penentu konflik |
| `updated_at` | dasar sinkronisasi delta |
| `updated_by` | siapa terakhir mengubah |
| `deleted_at` | hapus lunak |
| `sync_state` | hanya untuk tabel yang ikut sinkronisasi offline |

## 3. Hapus itu lunak

- Bawaan: isi `deleted_at`, bukan `DELETE`.
- Setiap query menyaring `deleted_at IS NULL`.
- Hapus keras hanya untuk data uji atau permintaan eksplisit.
- Data terhapus tidak muncul di hitungan, filter, atau ekspor.

## 4. Validasi di batas

- Validasi input sebelum masuk database.
- Validasi respons pihak ketiga sebelum dipakai UI.
- Jangan percaya data dari klien; periksa ulang di server.
- Satu skema validasi dipakai klien dan server.

## 5. Konflik

- Setiap baris yang bisa diubah dari dua tempat punya penanda waktu.
- Yang menang adalah yang paling baru **dibuat**, bukan yang terakhir sampai.
- Konflik yang tidak bisa diputuskan otomatis: simpan keduanya, tandai untuk diperiksa.
- Jangan menyelesaikan konflik dengan menimpa diam-diam.

## 6. Migrasi

- Perubahan skema lewat berkas migrasi, bukan edit langsung.
- Migrasi harus bisa dijalankan ulang tanpa error.
- Kolom baru wajib punya default atau boleh kosong.
- Jangan menghapus kolom di migrasi yang sama dengan kode yang masih memakainya.

## 7. Larangan

- Query di dalam perulangan. Ambil sekali, olah di memori.
- `SELECT *` tanpa alasan.
- Menyimpan kata sandi tanpa hash.
- Menyimpan tanggal sebagai teks bebas.
- Menyimpan uang atau nilai ujian sebagai pecahan tanpa alasan tertulis.
- Menyimpan hitungan yang bisa dihitung ulang, kecuali sudah diukur terlalu mahal.
