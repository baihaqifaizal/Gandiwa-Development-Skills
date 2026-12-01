# Global-detail.md — penjelasan aturan koding

Referensi, bukan aturan tambahan. Aturan yang mengikat ada di `Global.md`. Baca file ini hanya di paket P3, atau saat membuat modul baru, memindahkan kode, atau memutuskan penamaan.

## Struktur

Satu file satu tanggung jawab, satu folder satu fitur atau satu lapisan. Nama file harus jelas dalam sekali baca.

```text
editor/
  renderer.ts
  history.ts
  selection.ts
export/
  pdfExporter.ts
```

Cara cek: baca nama file, tebak isinya. Kalau tebakan pertama meleset, namanya gagal.

Ukuran:

| Baris | Tindakan |
| :--- | :--- |
| 100–300 | ideal |
| 300–500 | boleh |
| 500–800 | wajib alasan di header |
| 800–1500 | wajib dipecah |
| >1500 | dilarang |

## Penamaan

| Elemen | Gaya | Contoh |
| :--- | :--- | :--- |
| Komponen UI | PascalCase | `StudentForm.tsx` |
| File lain | kebab-case atau camelCase, konsisten per folder | `sync-queue.ts` |
| Fungsi dan variabel | camelCase | `calculateLevel` |
| Konstanta | UPPER_SNAKE_CASE | `MAX_QUEUE_SIZE` |
| Tipe dan interface | PascalCase | `SyncOperation` |
| Tabel dan kolom database | snake_case | `student_profiles`, `updated_at` |

Satu folder satu gaya. Dilarang singkatan tidak umum (`usr`, `std`, `mtr`). `url`, `id`, `api` boleh.

## Konstanta

Angka dan string yang punya makna tidak ditulis langsung di logika.

```ts
// Salah
if (size > 2048) { ... }

// Benar
const MAX_FILE_SIZE_KB = 2048
if (size > MAX_FILE_SIZE_KB) { ... }
```

Pengecualian: `0`, `1`, `-1`, dan indeks array.

## State, logic, UI

- State: data dan status.
- Logic: aturan bisnis dan perhitungan.
- UI: tampilan dan interaksi.

Di React: hook untuk state, service untuk logic, komponen untuk UI. Kalau satu komponen berisi query database, perhitungan, dan manipulasi DOM sekaligus, file itu melanggar.

## Dependensi

Satu arah: fitur ke shared. Shared tidak mengimpor fitur. Antar fitur tidak saling mengimpor; kalau butuh, pindahkan bagian bersama ke shared. Tidak ada circular dependency.

## Efek samping

Efek samping harus eksplisit dan tercatat di header fungsi. Jangan membuat `saveUser` yang diam-diam mengirim email, mengisi cache, menulis log audit, atau memicu event. Kalau perlu, pisahkan jadi fungsi yang namanya menjelaskan efeknya.

## Error handling

```ts
// Dilarang
try { ... } catch {}

// Benar
try { ... } catch (error) {
  console.error('saveStudent gagal:', error)
}
```

- Fungsi yang bisa gagal punya jalur kegagalan jelas: lempar error bertipe, atau kembalikan hasil yang konsisten.
- Jangan menampilkan pesan mentah dari database atau server ke pengguna.
- Jangan menyimpan error ke cache.

## Type safety

- Data utama punya `type` atau `interface`.
- `any` dilarang untuk data domain. Kalau terpaksa, tulis `// WHY:` yang menjelaskan alasannya.
- Validasi di batas sistem: form, API, impor berkas, response eksternal.
- Tipe bersama disimpan di satu tempat, jangan diduplikasi.

## Komentar lengkap

Header file:

```ts
/**
 * @file syncQueue.ts
 * @description <satu kalimat tujuan file>
 */
```

Fungsi publik: `@function`, `@description`, dan `@usedBy`. Tag `@param`, `@returns`, `@sideEffects`, `@throws`, `@calls` hanya ditambahkan kalau tidak jelas dari nama atau ada efek samping.

- `@usedBy` wajib untuk fungsi publik. Tanpa itu, AI harus mencari pemanggil dengan grep.
- File panjang boleh dibagi dengan divider yang formatnya konsisten: `// ─── ADMIN: SISWA CRUD ───────`.
- Tag dan marker harus bisa dicari mesin. Kalau tidak bisa di-grep, anggap tidak ada.
- Komentar menjelaskan kenapa, bukan mengulang kode.
- Marker: `WHY:`, `NOTE:`, `HACK:`, `TODO:`, `FIXME:`, `SAFETY:`.
- Dilarang mengomentari kode mati. Hapus saja, Git menyimpan riwayatnya.
- Komentar basi lebih berbahaya daripada tidak ada komentar.

## Dokumentasi dan bahasa

- Kalau kode berubah, header komentar dan `Detail/` diperbarui di perubahan yang sama.
- Kalau tidak ada dokumen yang berubah, laporan mencantumkan "tidak ada perubahan".
- Komentar dan dokumen memakai Bahasa Indonesia. Nama variabel, fungsi, dan tipe memakai Bahasa Inggris teknis. Pesan untuk pengguna memakai Bahasa Indonesia.

## Prinsip 10 detik

Kalau tujuan sebuah file, fungsi, atau folder tidak bisa dipahami dalam 10 detik dari namanya, nama itu gagal.
