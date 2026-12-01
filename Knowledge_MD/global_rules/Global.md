# Global.md — aturan koding

Wajib saat mengubah kode (P1–P3). Penjelasan, contoh, dan tabel penamaan ada di `Global-detail.md`; itu referensi, bukan aturan tambahan.

## Berkas

- Satu berkas satu tanggung jawab. Nama harus bisa ditebak isinya.
- Dilarang: `utils`, `helper`, `common`, `misc`, `temp`, dan `index` yang isinya campuran logika.
- Ideal 100–300 baris, maksimal 500. Di atas 500 wajib alasan di header.
- Satu folder satu gaya penamaan. Dilarang singkatan tidak umum.

## Fungsi

- Satu fungsi satu tugas. Nama berupa aksi spesifik: `saveDocument`, `compressImage`.
- Maksimal 50 baris dan 5 parameter. Lebih dari 5 parameter: bungkus jadi objek.
- Maksimal 3 tingkat percabangan. Di tingkat keempat, pakai early return atau pecah fungsi.
- Dilarang nama ambigu: `run`, `doIt`, `process`, `handle`, `execute`, `manage`.

## Data dan alur

- State, logic, dan UI dipisah. Komponen tidak query database.
- Dependensi satu arah: fitur ke shared. Shared tidak mengimpor fitur. Tidak ada circular dependency.
- Efek samping harus terlihat dari nama fungsi atau tercatat di header.
- Angka dan string bermakna jadi konstanta. Pengecualian `0`, `1`, `-1`, indeks array.

## Error dan tipe

- `catch` kosong dilarang. Setiap `catch` mencatat error dengan konteks.
- Jangan menampilkan pesan mentah database atau server ke pengguna. Jangan menyimpan error ke cache.
- Data domain punya `type` atau `interface`. `any` dilarang; kalau terpaksa, tulis `// WHY:`.
- Validasi di batas sistem: form, API, impor berkas, respons eksternal.

## Komentar

- Header berkas: `@file` dan `@description`.
- Fungsi publik: `@function`, `@description`, dan `@usedBy`.
- Tag lain (`@param`, `@returns`, `@sideEffects`, `@throws`) hanya kalau tidak jelas dari nama atau ada efek samping.
- Komentar menjelaskan kenapa, bukan mengulang kode. Komentar basi lebih buruk daripada tidak ada.
- Komentar dan dokumen Bahasa Indonesia; nama variabel, fungsi, dan tipe Bahasa Inggris.

## Verifikasi

Jalankan berurutan sampai yang pertama gagal: type check, lint, test, build.

- Jangan menyatakan selesai tanpa melihat output.
- Ambil 20 baris terakhir atau bagian yang gagal saja.
- Kalau tidak ada test, tulis cara cek manual di laporan dan lakukan.
- Jangan mematikan lint atau menghapus test.
