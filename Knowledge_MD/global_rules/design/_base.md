# Design: dasar

Berlaku untuk semua frontend. Baca ini dulu, lalu satu varian: `shadcn.md`, `mui.md`, `tailwind.md`. Tabel lapis tema, bentuk halaman, spasi, gerak, dan responsif ada di `design/_detail.md`.

## 1. Tema

- Semua warna, font, radius, dan bayangan dari satu tempat, bukan dari komponen.
- Urutan lapis tidak boleh diubah; lapis 1 dimuat setelah lapis 2 membuat token brand hilang.
- White-label: satu berkas terakhir adalah target ganti tema.

## 2. Warna

Pakai peran, bukan nama warna.

| Peran | Untuk |
| :--- | :--- |
| latar | halaman, kartu, popup; tiga tingkat |
| teks | utama, sekunder, di atas warna aksi |
| aksi | utama, sekunder, bahaya |
| status | sukses, peringatan, informasi, nonaktif |
| garis | batas biasa dan batas input |
| fokus | cincin fokus |

Dilarang: nama warna langsung (`white`, `blue-600`), nilai token mentah, `dark:` manual kalau token sudah menangani, warna baru di komponen.

## 3. Komponen

- Pakai komponen bersama sebelum membuat baru.
- Input, select, textarea, checkbox wajib wrapper.
- Satu komponen satu tugas; varian lewat props.
- Jangan ubah komponen bersama untuk satu halaman; bungkus di komponen halaman.
- Ikon diimpor per berkas.

## 4. Keadaan tampilan

Setiap tampilan data punya empat keadaan: memuat, kosong, gagal, ada isi. Kosong bukan gagal. Tombol punya keadaan menunggu dan nonaktif. Pemuatan lama memakai progres dengan teks, bukan spinner kosong.

## 5. Aksesibilitas

- Kontras teks minimal 4.5:1.
- Setiap kontrol punya label; fokus terlihat; semua aksi bisa dipakai keyboard.
- Jangan memakai warna sebagai satu-satunya penanda status.

## 6. Larangan

- Jangan menambah library UI atau ikon tanpa alasan.
- Jangan menduplikasi komponen.
- Jangan memakai inline `style` kalau token bisa.
- Jangan mengubah urutan tema untuk satu halaman.
