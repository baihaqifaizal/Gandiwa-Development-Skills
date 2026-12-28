# Berkontribusi

Terima kasih sudah mau membantu merawat aturan kerja AI ini.

## Cara mengusulkan perubahan

1. Buka issue dulu untuk perubahan aturan yang besar, supaya alasannya jelas
   sebelum ada yang menulis ulang dokumen.
2. Untuk perbaikan kecil (typo, link rusak, kalimat membingungkan), langsung
   kirim pull request saja.
3. Satu PR satu maksud. Jangan campur perubahan aturan, dokumentasi, dan
   kode CLI dalam satu PR.

## Sebelum mengirim PR

- Pastikan perubahanmu tidak bertabrakan dengan urutan kekuatan aturan yang
  dijelaskan di `ABOUT.md`.
- Kalau mengubah perintah CLI atau cara pasang, sesuaikan `README.md`
  (bagian Bahasa Indonesia dan English) dan `ABOUT.md` sekaligus.
- Kalau mengubah isi paket, naikkan versi di `package.json` dan catat di
  `CHANGELOG.md` bagian `Unreleased`.
- Uji pasang di project kosong: install paket, jalankan perintah init dan
  doctor, lalu pastikan tidak ada file project yang tertimpa tanpa sengaja.

## Yang tidak diterima

- Aturan yang hanya berlaku untuk satu project pribadi. Aturan khusus project
  tempatnya di `user_rules/`, bukan di aturan global.
- Secret, token, atau data pribadi dalam bentuk apa pun.
- Menghapus dokumen tanpa penjelasan penggantinya.
