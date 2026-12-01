# Contoh aturan khusus project

File ini cuma contoh. Tidak dibaca sebagai aturan. Hapus atau biarkan.

Folder `user_rules/` ada di atas `global_rules/` dalam urutan kekuatan. Apa pun yang kamu tulis di sini menang atas aturan dari paket.

## Format

- Satu file satu topik. Nama bebas, berakhiran `.md`, huruf kecil.
- File berawalan `_` diabaikan. Dipakai untuk catatan yang bukan aturan.
- Sebut aturan global mana yang diganti, kalau ada. Tanpa itu, aturanmu tidak bisa dicek.

## Contoh 1 — mengganti varian desain

```md
# Tampilan

Project ini memakai MUI, bukan shadcn. `design/shadcn.md` tidak berlaku.
Yang berlaku `design/mui.md`, ditambah catatan di bawah.

- Semua jarak memakai `sx`, bukan kelas utilitas.
- Warna tidak boleh ditulis langsung; ambil dari token tema.
```

## Contoh 2 — menambah aturan yang tidak ada di global

```md
# Data absensi

- Tabel `absensi` hanya boleh ditulis lewat `src/lib/absensi.ts`.
- Rekap harian dihitung sekali per hari, bukan per request.
```

## Contoh 3 — mempersempit aturan global

```md
# Komentar

Aturan bagian "Komentar" di `Global.md` berlaku, dengan satu pengecualian:
file di `src/legacy/` tidak perlu ditambah komentar baru, karena akan dihapus.
```

## Yang tidak boleh ditulis di sini

- Salinan isi `global_rules/`. Cuma yang berbeda.
- Aturan yang tidak bisa dicek. "Kode harus rapi" bukan aturan.
- Rahasia, token, atau kredensial.
