# White Label Design

## 1. Tujuan

Satu file untuk mengganti seluruh tampilan aplikasi. Ganti logo, warna, font, dan bentuk sudut — tanpa menyentuh satu pun komponen.

Kalau untuk mengubah tema harus mengedit 40 file komponen, sistemnya gagal. Kalau cukup menempel satu blok CSS, sistemnya berhasil.

---

## 2. Struktur folder

```text
lib/theme/
├── globals.css        ← entry point TUNGGAL, di-import di app/layout.tsx
├── base.css           ← token default Shadcn (JANGAN DIEDIT)
├── schoolos.css       ← branding bawaan SchoolOS (JANGAN DIEDIT)
├── utilities.css      ← helper class dan pembungkus Material
├── motion.css         ← satu sumber semua animasi dan keyframes
├── responsive.css     ← satu sumber breakpoint dan safe area
└── custom/
    └── custom.css     ← TARGET WHITE-LABEL
```

---

## 3. Urutan import (mutlak)

`globals.css` mengimpor berurutan seperti ini. **Jangan pernah mengubah urutannya.**

| Urutan | File | Boleh diedit | Perannya |
| :--- | :--- | :--- | :--- |
| 1 | `base.css` | tidak | kontrak token Shadcn |
| 2 | `schoolos.css` | tidak | branding default SchoolOS |
| 3 | `utilities.css` | ya | helper class |
| 4 | `motion.css` | ya | semua animasi |
| 5 | `responsive.css` | ya | semua responsif |
| 6 | `custom/custom.css` | ya | override white-label |

Alasannya CSS bekerja dengan urutan: yang dimuat terakhir menang. Kalau lapis 1 dimuat setelah lapis 6, semua nilai dari `custom.css` tertimpa dan tema kembali ke default. Gejalanya: kamu menempel tema baru, tidak ada yang berubah, dan tidak ada error apa pun.

---

## 4. Isi tiap lapis

**`base.css`** — token mentah dari Shadcn. Semua variabel yang dipakai komponen didefinisikan di sini dalam format OKLCH (Tailwind v4). Tidak pernah diedit, karena akan tertimpa saat Shadcn diperbarui.

**`schoolos.css`** — branding bawaan: warna sekolah, radius, font. Ini yang membuat aplikasi terlihat "SchoolOS" sebelum ada white-label.

**`utilities.css`** — kelas bantu dan pembungkus komponen Material (kalau ada bagian yang masih MUI).

**`motion.css`** — semua `@keyframes` dan kelas `animate-*`. Alasan dipisah: animasi inline tidak bisa diganti tema, dan tidak bisa diaudit.

**`responsive.css`** — breakpoint, `pt-safe`, `pb-safe` untuk notch dan home bar.

**`custom/custom.css`** — satu-satunya file yang disentuh saat mengganti tema. Semua isinya override.

---

## 5. Cara ganti tema

1. Buka `ui.shadcn.com/create`.
2. Pilih warna dasar, warna aksen, font, dan radius.
3. Copy seluruh output CSS.
4. Tempel ke `lib/theme/custom/custom.css`, ganti seluruh isinya.
5. Simpan. Selesai — seluruh aplikasi berubah tanpa satu komponen pun disentuh.

Kalau hasilnya tidak berubah, hampir pasti penyebabnya urutan import, bukan isi `custom.css`.

---

## 6. Yang ikut berubah otomatis

Semua ini berubah karena memakai token, bukan nilai langsung:

- latar halaman, kartu, popup, sidebar
- teks utama, teks sekunder, teks di atas warna aksi
- tombol utama, tombol sekunder, tombol bahaya
- warna status: sukses, peringatan, informasi, nonaktif
- garis, garis input, cincin fokus
- radius sudut, bayangan, font

---

## 7. Yang TIDAK ikut berubah

Hal-hal ini harus diputuskan saat dibuat, bukan diharapkan ikut:

- **Logo dan favicon.** Berkas gambar, bukan token.
- **Ilustrasi dan gambar materi.** Sama.
- **Teks nama sekolah.** Diambil dari database pengaturan, bukan dari CSS.
- **Tata letak.** Struktur halaman tidak ikut berubah; hanya warnanya.
- **Grafik dan chart.** Warna seri grafik harus dibaca dari token, bukan ditulis `#3b82f6` di konfigurasi chart.

Kalau chart masih memakai warna hardcoded, tema baru akan setengah jalan: halaman berubah, grafiknya tidak.

---

## 8. Penyebab white-label rusak

Checklist saat tema baru tidak bekerja seperti seharusnya:

- [ ] `custom.css` diimpor **terakhir**, bukan di tengah atau awal
- [ ] `globals.css` tidak mengimpor `base.css` dua kali
- [ ] Tidak ada komponen yang menulis warna langsung (`text-white`, `bg-blue-600`)
- [ ] Tidak ada `hsl(var(--primary))` di dalam komponen
- [ ] Tidak ada `dark:` manual yang menimpa token
- [ ] Chart dan grafik membaca warna dari token
- [ ] `base.css` dan `schoolos.css` tidak pernah diedit
- [ ] Tidak ada `<style>` inline yang mendefinisikan token

Satu saja terlewat, tema akan berubah sebagian dan sulit dilacak karena tidak ada error.

---

## 9. Cara menguji

Setelah menempel tema baru:

1. Buka halaman login, dashboard, dan satu halaman publik.
2. Ganti ke mode gelap lalu terang.
3. Periksa kontras teks minimal 4.5:1 di kedua mode.
4. Buka satu dialog dan satu dropdown — popup sering memakai token berbeda.
5. Periksa satu grafik, satu badge status, dan satu tombol bahaya.
6. Cek di lebar 360px, 768px, dan 1280px.

Kalau keenam langkah itu lolos, temanya benar-benar berlaku.

---

## 10. Token minimal di `custom.css`

Saat membuat tema sendiri tanpa generator, ini yang wajib didefinisikan:

```css
:root {
  --background: ...;  --foreground: ...;
  --card: ...;        --card-foreground: ...;
  --popover: ...;     --popover-foreground: ...;
  --primary: ...;     --primary-foreground: ...;
  --secondary: ...;   --secondary-foreground: ...;
  --muted: ...;       --muted-foreground: ...;
  --accent: ...;      --accent-foreground: ...;
  --destructive: ...; --destructive-foreground: ...;
  --success: ...;     --warning: ...;  --info: ...;
  --border: ...;      --input: ...;    --ring: ...;
  --radius: ...;
  --sidebar: ...;     --sidebar-foreground: ...;
}

.dark {
  /* pasangan yang sama, versi gelap */
}
```

Aturan: setiap `--x` harus punya pasangan `--x-foreground`. Tanpa itu, teks di atas warna tersebut memakai warna bawaan dan kontrasnya rusak.

---
