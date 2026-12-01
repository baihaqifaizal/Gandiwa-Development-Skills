# Design: detail

Referensi. Aturan mengikat ada di `design/_base.md`. Baca saat membuat halaman atau komponen baru, atau di P3.

## Lapis tema

| Lapis | Isi | Boleh diedit |
| :--- | :--- | :--- |
| 1 | token dasar library | tidak |
| 2 | brand bawaan project | tidak |
| 3 | utility class | ya |
| 4 | animasi, semua keyframes | ya |
| 5 | responsif dan safe area | ya |
| 6 | tema custom, target white-label | ya |

White-label: satu berkas terakhir adalah target ganti tema. Jangan menyebar override ke komponen.

## Bentuk halaman

```text
Header halaman : judul + satu baris penjelasan
Section        : kartu berisi judul, penjelasan singkat, isi
Aksi           : tombol utama, tombol garis, tombol bahaya
Status         : badge dengan varian, bukan teks berwarna
```

Maksimal tiga section per halaman sebelum perlu tab.

## Spasi dan ukuran

- Skala kelipatan 4 atau 8, bukan angka acak.
- Satu radius, satu skala bayangan, satu skala teks per project.
- Ukuran teks memakai token, bukan piksel langsung.

## Gerak

- Semua keyframes di satu berkas animasi, tidak inline.
- Class animasi `animate-*`.
- Hormati `prefers-reduced-motion`.
- Animasi tidak boleh menahan input.

## Responsif

- Mobile-first. Uji 360, 768, 1280.
- Safe area memakai utility, bukan angka.
- Jangan menyembunyikan fungsi penting di layar kecil; ubah susunannya.
- Tabel lebar wajib punya jalur gulir atau versi kartu.
