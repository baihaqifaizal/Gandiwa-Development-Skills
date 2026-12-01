# Caching: dasar

Berlaku untuk semua cache. Varian: `kv.md`, `localstorage.md`.

## 1. Simpan lama, hapus saat tulis

```text
baca  → ada di cache? pakai : query, lalu simpan
tulis → simpan ke database, lalu hapus kunci terkait
```

Bukan menunggu kedaluwarsa: pengguna tidak melihat data lama setelah ia sendiri mengubahnya.

## 2. Invalidasi setelah sukses

Hapus kunci **setelah** database berhasil menyimpan. Kalau dihapus lebih dulu lalu penyimpanan gagal, cache kosong dan pengguna melihat data yang tidak pernah ada.

## 3. Kunci berprefix

Format: `<lapisan>:<entitas>:<penanda>`.

```text
cache:siswa:profil:123
cache:kelas:daftar:semua
```

Tanpa prefix, kunci bertabrakan dan invalidasi menghapus data yang salah.

## 4. Jangan menyimpan ini

- `null` atau hasil kosong.
- Error.
- Data rahasia yang sama untuk semua pengguna.
- Response yang bergantung peran, kecuali kuncinya menyertakan peran.

## 5. Ukur dulu

Cache menambah lapisan yang bisa salah. Tambahkan hanya setelah ada bukti query mahal atau sering dipanggil. Tanpa angka, jangan menambah cache.

## 6. Tulis tidak di-cache

Yang di-cache hanya hasil baca.

## 7. Larangan

- Cache tanpa cara menghapusnya.
- Menghapus seluruh cache karena satu perubahan kecil.
- Satu kunci untuk data yang berbeda per pengguna.
- Cache tanpa batas waktu, kecuali datanya benar-benar statis.
