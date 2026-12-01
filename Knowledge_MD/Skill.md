# Skill.md

File pertama di setiap prompt. Isinya: paket baca, urutan kekuatan aturan, dan berkas yang boleh disentuh. Jangan membaca kode atau menjawab sebelum berkas ini dibaca.

## Urutan kekuatan aturan

Kalau bertentangan, yang atas menang.

| Urutan | Sumber |
| :--- | :--- |
| 1 | `user_rules/*.md` |
| 2 | `global_rules/Global.md`, `global_rules/Debug.md` |
| 3 | `global_rules/<domain>/_base.md` + satu varian |
| 4 | `global_rules/stack/<platform>.md` |

- `user_rules/` milik user: baca sekali di awal, abaikan `_`. Kalau menimpa aturan global, tulis `Override: <berkas global> → user_rules/<berkas>` di laporan.
- `global_rules/` ditimpa tiap update. Jangan diedit; usulkan di chat.
- Varian menambahkan `_base`; kalau lebih spesifik, varian menimpa bagian yang sama.
- Varian aktif: baris `Aturan aktif` di `Project/STACK.md`. Jangan menebak. Kosong, atau masih berisi placeholder `<...>`? Anggap belum diisi: tentukan dari isi `STACK.md` dan sebutkan pilihanmu.
- Domain yang tidak dipakai project (misal tanpa database) ditulis `database: tidak ada` di `Aturan aktif`. Itu sah; jangan memaksa memilih varian.
- Platform tanpa berkas: pakai `_base.md`, usulkan berkasnya.
- `*_detail.md` referensi: baca saat membuat struktur baru atau di P3. `*_TEMPLATE.md` hanya contoh.

## Paket baca

Pilih paket sebelum perubahan pertama. Kalau tugas melebar, naik paket.

| Paket | Pemicu | Wajib dibaca |
| :--- | :--- | :--- |
| **P0 Tanya** | tidak mengubah berkas | file ini |
| **P1 Sunting** | 1–2 berkas, tanpa struktur baru | file ini + `Global.md` + satu `detail_*.md` |
| **P2 Fitur** | berkas baru, alur baru, atau >2 berkas | P1 + bagian fitur `STACK.md` + varian domain |
| **P3 Periksa** | audit atau refactor menyeluruh | `Global.md` + `*_detail.md` + semua `detail_*.md` |

P0 tidak membaca aturan koding; P1–P3 wajib `Global.md`. P0 yang butuh bukti dari kode mencari dengan cara P1, tanpa mengubah.

## Alur

1. **Baca file ini.**
2. **Tentukan paket** dan varian dari `Aturan aktif`.
3. **Baca daftar isi, bukan isi.** Peta: `Detail/folder.md` → satu `detail_*.md`. Kode dicari lewat tag `@function` dan `@description`.
4. **Kerjakan** hanya di berkas yang sudah ketemu.
5. **Perbarui** header berkas yang berubah, lalu indeks `Detail/` kalau daftar berkas berubah.
6. **Tambah satu baris log**, lalu lapor 3 baris.

P0 tidak melakukan langkah 4–6 (tidak mengubah berkas, tidak menulis log). Kalau pertanyaannya menyangkut kode, P0 tetap boleh memakai langkah 3 untuk mencari jawabannya. P3 menambah: baca semua indeks dan catat temuan di `Audit/`.

## Jenis permintaan (P1 dan P2)

| Permintaan | Tambahan wajib | Baca jika perlu |
| :--- | :--- | :--- |
| Ubah fitur | `STACK.md` bagian fitur, satu `detail_*.md` | `README.md` |
| Fitur baru | `README.md`, `STACK.md`, satu `detail_*.md` | `Plans/` |
| Desain atau UI | `design/_base.md` + satu varian, satu `detail_*.md` | — |
| Database atau query | `database/_base.md` + satu varian, satu `detail_*.md` | `caching/` |
| Cache atau performa | `caching/_base.md` + satu varian | `stack/` |
| Bug | `Debug.md`, satu `detail_*.md`, header fungsi | 3 `Audit/` terbaru |
| Deploy | `stack/<platform>.md` | `STACK.md` |

`Global.md` sudah wajib di P1–P3, jadi tidak diulang.

## Hemat token

- Grep dulu, lalu baca 30 baris di sekitar hasil. Jangan buka berkas utuh.
- `STACK.md`: grep judul fitur, baca bagian itu saja. Berkas di atas 300 baris: header + bagian yang cocok.
- Jangan membaca ulang berkas yang sudah dibaca, atau seluruh folder kalau daftar isinya cukup.
- Output verifikasi: 20 baris terakhir atau bagian yang gagal.
- Lebih dari 5 berkas kode: berhenti dan lapor berkas apa dan kenapa, lalu tunggu persetujuan user sebelum lanjut. P3 (audit/refactor menyeluruh) dikecualikan dari berhenti otomatis, tapi tetap melapor daftar berkas sebelum mengubah. Aturan dan indeks tidak dihitung.

## Berkas yang boleh disentuh

Boleh dibuat: `Detail/detail_<folder>.md`, `Plans/<nama-fitur>.md`, `Audit/audit_<nomor>_<judul>.md`, `Log/log.md` kalau belum ada.

Boleh diedit: `Project/*.md`, `Detail/folder.md`, `Detail/detail_*.md`, `Audit/audit_*.md` (hanya `- [ ]` → `- [x]` dan tambah baris perbaikan), `Log/log.md` (tambah di akhir).

Jangan: `Skill.md`, `global_rules/`, `user_rules/`, `CUSTOM/`, template, baris log lama, dan berkas MD lain di luar dua daftar di atas. Jangan membuat berkas atau folder lain di `Detail/`, `Log/`, `Audit/`, `Plans/`.

## Log

Satu berkas `Log/log.md`, satu baris per sesi, ditambah di akhir:

```text
2026-12-01 14:20 | Skill.md: paket P0-P3, Global.md dipangkas | verify: grep ok
```

Urutan: waktu | yang berubah | verifikasi. Tambah `why: <alasan>` hanya kalau tidak jelas dari nama berkas. P0 tidak menulis log.

## Cara lapor

```text
Updated: <berkas> — <satu baris>
Docs: <berkas dokumen> | tidak ada perubahan
Verify: <yang dicek> — <hasilnya>
```

## Selesai itu kalau

Pemeriksaan di `Global.md` bagian Verifikasi sudah dijalankan, header dan indeks sinkron, log sudah ditambah, dan laporan sudah ditulis.
