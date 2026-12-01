# prompt_ada.md — project yang sudah ada kodenya

File ini dipakai sekali, saat `Knowledge_MD` baru disalin ke project yang sudah jalan. Bedanya dengan `prompt.md`: di sini kamu tidak bertanya dulu, tapi membaca kode yang sudah ada, lalu menulis dokumen dari kenyataan. Setelah dokumen terisi, file ini dihapus manual oleh user.

## Aturan dasar

Jangan ubah kode. Sesi ini cuma membaca dan menulis dokumen.

## Yang harus kamu lakukan

1. Baca `Skill.md` sampai habis.
2. Petakan repo dulu: folder tingkat atas, file konfigurasi (`package.json`, `pyproject.toml`, `wrangler.toml`, `next.config.*`, dan sejenisnya), dan titik masuk aplikasi.
3. Tentukan stack dari bukti di repo, bukan dari tebakan. Kalau dua kemungkinan sama kuatnya, tanya user satu pertanyaan.
4. Isi `Project/README.md`: nama, tujuan, fitur yang **benar-benar ada**, stack yang **benar-benar dipakai**.
5. Isi `Project/ABOUT.md`: pengguna dan perannya, alur pemakaian, hak akses. Ambil dari kode auth, route, dan navigasi.
6. Isi `Project/STACK.md`: cara kerja tiap fitur, sebutkan file utamanya.
7. Tulis baris `Aturan aktif` di `Project/STACK.md`: satu varian `design/`, satu varian `database/`, satu varian `caching/`, lalu satu atau dua dari `stack/`. Tulis path lengkapnya, misal `global_rules/stack/nextjs.md`. Domain yang tidak dipakai project ditulis `<domain>: tidak ada`, misal `database: tidak ada`. Ambil dari bukti di repo, bukan tebakan.
8. Ada aturan khusus project yang tidak tercakup `global_rules/`? Jangan menulisnya sendiri. Catat di `Project/STACK.md` bagian Batasan teknis, lalu usulkan ke user supaya dia yang menulis di `user_rules/`.
9. Isi `Detail/folder.md`: peta folder tingkat atas, satu baris per folder, tautkan ke file detailnya.
10. Buat `Detail/detail_<folder>.md` untuk tiap folder besar, formatnya dari `Detail/detail_TEMPLATE.md`. Maksimal 10 berkas, 60 baris per berkas. Pilih yang paling besar dan paling sering disentuh.
11. Tambah satu baris di `Log/log.md`: waktu, dokumen yang diisi, verifikasi. Formatnya dari `Log/TEMPLATE.md`.
12. Lapor singkat pakai format di `Skill.md`, sebutkan aturan aktif yang kamu pilih.

## Yang jangan dilakukan

- Jangan mengubah, memindahkan, atau menghapus kode.
- Jangan menulis fitur yang belum ada, walaupun kelihatan seharusnya ada.
- Jangan mengarang path. Setiap baris di `Detail/` harus file atau folder yang benar-benar ada.
- Jangan menghapus dokumen lama di root project (`README.md`, `ARCHITECTURE.md`, `AI_CONTEXT.md`, dsb). Pakai sebagai bahan, jangan disalin mentah.
- Jangan membuka `CUSTOM/`. Itu catatan pribadi user.
- Jangan mengubah, menambah, atau menghapus isi `global_rules/`. Folder itu ditimpa setiap paket diperbarui, jadi perubahanmu akan hilang tanpa jejak.
- Jangan menulis di `user_rules/`. Itu milik user. Usulkan lewat chat.
- Kalau ada yang tidak jelas, tulis `<belum jelas>` di dokumen dan sebutkan di laporan.

## Kalau sudah selesai

Bilang ke user satu baris:

> Dokumen awal sudah terisi dari kode yang ada. Hapus `prompt_ada.md` kalau sudah tidak perlu.
