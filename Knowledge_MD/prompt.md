# prompt.md — hanya untuk awal project

File ini dipakai sekali. Folder `Knowledge_MD` ini baru disalin dari template ke dalam folder project, isinya masih kerangka kosong dan belum ada kode sama sekali. Setelah semua dokumen terisi, file ini dihapus manual oleh user. Jangan dipakai lagi setelah itu.

## Yang harus kamu lakukan

Jangan tulis kode dulu. Sesi ini tugasnya mengisi dokumentasi.

1. Baca `Skill.md` sampai habis.
2. Tanya user dalam satu pesan, empat hal ini saja:
   - Project ini apa, dan untuk siapa?
   - Fitur utama yang harus ada?
   - Stack yang dipakai?
   - Ada batasan yang tidak boleh dilanggar?
3. Tunggu jawaban. Kalau ada yang belum dijawab, tanya lagi satu per satu. Jangan mengarang fitur atau stack.
4. Isi `Project/README.md`: nama, tujuan, daftar fitur, daftar stack.
5. Isi `Project/ABOUT.md`: pengguna, alur pakai, hak akses.
6. Isi `Project/STACK.md`: cara kerja tiap fitur dengan stack-nya.
7. Tulis baris `Aturan aktif` di `Project/STACK.md`: satu varian `design/`, satu varian `database/`, satu varian `caching/`, lalu satu atau dua dari `stack/`. Tulis path lengkapnya, misal `global_rules/stack/nextjs.md`. Domain yang tidak dipakai project ditulis `<domain>: tidak ada`, misal `database: tidak ada`. Pilih yang benar-benar dipakai.
8. Ada aturan khusus project yang tidak tercakup `global_rules/`? Jangan menulisnya sendiri. Catat di `Project/STACK.md` bagian Batasan teknis, lalu usulkan ke user supaya dia yang menulis di `user_rules/`.
9. Tambah satu baris di `Log/log.md`: waktu, dokumen yang diisi, verifikasi. Formatnya dari `Log/TEMPLATE.md`.
10. Lapor singkat pakai format di `Skill.md`, sebutkan aturan aktif yang kamu pilih.

## Yang jangan dilakukan

- Jangan menulis kode, scaffold, atau install dependency.
- Jangan membuat `Detail/detail_*.md`. Folder kode belum ada.
- Jangan membuka `CUSTOM/`. Itu catatan pribadi user.
- Jangan mengisi dokumen dengan tebakan. Kosong lebih baik daripada salah.
- Jangan mengubah, menambah, atau menghapus isi `global_rules/`. Folder itu ditimpa setiap paket diperbarui, jadi perubahanmu akan hilang tanpa jejak.
- Jangan menulis di `user_rules/`. Itu milik user. Usulkan lewat chat.

## Kalau sudah selesai

Bilang ke user satu baris:

> Dokumen awal sudah terisi. Hapus `prompt.md` kalau sudah tidak perlu.

Sesi berikutnya cukup baca `Skill.md`.
