# Stack: Vanilla

Cakupan: HTML, CSS, JavaScript tanpa framework. Halaman statis dan widget. Aturan umum di `Global.md`; kalau bentrok, aturan universal menang.

## 1. Satu berkas satu tugas

`index.html` untuk struktur, satu CSS untuk tampilan, satu JS per fitur. Jangan menaruh skrip besar di dalam HTML.

## 2. Modul, bukan global

Pakai `type="module"` dan `import`. Jangan menaruh variabel di `window` untuk berbagi antar berkas.

## 3. DOM aman

- `textContent` untuk teks dari pengguna. `innerHTML` hanya untuk markup yang kamu susun sendiri.
- Jangan membangun HTML dengan penggabungan string berisi input pengguna.
- Pasang event lewat `addEventListener`, bukan `onclick` di HTML.

## 4. State kecil dan terlihat

Satu objek state dan satu fungsi `render()` yang menggambar ulang dari state. Jangan mengubah DOM dari sepuluh tempat.

## 5. Pola yang menoleransi kegagalan

- Form tanpa JavaScript tetap harus masuk akal.
- Gambar punya `alt` dan ukuran, supaya tata letak tidak melompat.
- Pemuatan gagal menampilkan pesan, bukan layar kosong.

## 6. Tanpa build

Tanpa bundler, semua berkas harus bisa dibuka langsung dan berjalan. Impor pakai jalur relatif yang benar.

## Larangan khusus

- Jangan memakai `var`.
- Jangan memakai `document.write`.
- Jangan mengandalkan `setTimeout` untuk menunggu elemen lain siap.
- Jangan menaruh CSS di atribut `style` kalau bisa jadi kelas.
