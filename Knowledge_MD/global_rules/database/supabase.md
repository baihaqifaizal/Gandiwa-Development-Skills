# Database: Supabase

Dibaca bersama `database/_base.md`. Cakupan: Postgres, Auth, Storage, RLS, Realtime, `@supabase/supabase-js`.

## 1. RLS aktif di setiap tabel

RLS wajib menyala di semua tabel berisi data pengguna. Tanpa RLS, kunci publik di browser memberi akses penuh. Satu tabel tanpa RLS = satu tabel yang bisa dibaca siapa pun.

## 2. Dua client, dua wilayah

| Client | Kunci | Boleh dipakai di |
| :--- | :--- | :--- |
| browser | anon | komponen klien, untuk baca data yang memang boleh dilihat |
| admin | `service_role` | server action yang sudah diperiksa otorisasinya, dan server component |

`service_role` melewati RLS dan **dilarang** di komponen klien, route handler edge, atau middleware. Kalau bocor ke browser, seluruh database terbuka.

## 3. Otorisasi di baris pertama

Setiap server action yang menulis memeriksa peran sebelum apa pun: sebelum validasi, sebelum query.

```ts
'use server'
export async function deleteStudent(id: string) {
  await requireGuru()            // baris pertama
  // baru logika
}
```

Pemeriksaan di tengah fungsi berarti sebagian efek sudah terjadi sebelum ditolak.

## 4. Peran default paling rendah

Profil otomatis pengguna baru memakai peran terendah, bukan admin.

## 5. Keluar harus menghapus sesi

Panggil `supabase.auth.signOut()` sebelum redirect. `router.push('/login')` saja tidak menghapus sesi.

## 6. Storage ikut RLS

Bucket sensitif privat, akses lewat signed URL berumur pendek. Bucket publik hanya untuk aset yang boleh dilihat siapa pun: logo, gambar materi.

## 7. Bentuk data di satu tempat

Database `snake_case`, UI `camelCase`. Pemetaan di server action, bukan komponen.

```ts
const mapped = rows.map(r => ({ ...r, classLevel: r.class_level }))
```

Pemetaan yang disebar membuat satu perubahan kolom memecahkan banyak komponen.

## 8. Hitung di database

Statistik memakai `select('*', { count: 'exact', head: true })`. Jangan mengambil semua baris lalu menghitung di JavaScript.

## 9. Jangan bocorkan pesan error

Error Supabase menyebut tabel, kolom, dan policy. Petakan ke pesan umum; detailnya di log server.

## 10. Sebut kolom yang diambil

`.select('id, name, class_level')`, bukan `.select('*')`.

## 11. Migrasi

Berkas berurutan di `supabase/migrations/`. Jangan mengubah tabel langsung di dashboard. Aturan migrasi lain di `database/_base.md` pasal 6.

## Larangan khusus

- Token sesi jangan di `localStorage`. Pakai cookie httpOnly.
- Jangan query di dalam `map` atau perulangan. Ambil sekali dengan `.in()`.
- Jangan memakai Realtime untuk data yang cukup diambil sekali.
- Jangan memakai driver TCP di runtime edge. Lihat `stack/cloudflare.md`.
