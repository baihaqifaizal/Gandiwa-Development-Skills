# Stack: Next.js

Cakupan: App Router, server component, server action, route handler, `next/image`. Aturan umum di `Global.md`; kalau bentrok, aturan universal menang.

## 1. Server dulu, klien kalau perlu

Komponen bawaan adalah server component. `'use client'` hanya kalau butuh state, efek, atau event browser; letakkan di baris pertama berkas, header menyusul. Jangan menandai seluruh halaman klien karena satu tombol.

## 2. Server action tipis, logika tebal

Berkas action hanya pembungkus: periksa otorisasi, panggil modul domain, kembalikan hasil. Perhitungan dan query ada di modul.

```ts
'use server'
export async function createStudent(formData: FormData) {
  await requireGuru()
  return createStudentModule(formData)
}
```

## 3. Jangan panggil server action saat halaman pertama dimuat

Server action di `useEffect` saat pemuatan awal bisa gagal karena router belum siap. Baca data awal lewat client; untuk tulis, tunggu interaksi pengguna.

## 4. Revalidasi setelah menulis

Setelah simpan atau hapus, panggil `revalidatePath` atau `router.refresh()`. Data yang dikelola state komponen dimuat ulang lewat `loadData()`.

## 5. Gambar

`Image` dari `next/image` dengan `width` dan `height` presisi. `fill` hanya kalau wadahnya `relative` atau `absolute` dan punya dimensi.

## 6. Navigasi harus punya halaman

Setiap tautan sidebar wajib punya `page.tsx`. Kalau belum ada, buat placeholder "dalam pengembangan". Tautan mati lebih buruk daripada halaman kosong.

## 7. Cache yang tidak bisa dijelaskan

Rendering aneh: halaman 404 padahal berkas ada, atau isi basi. Hapus folder build dan jalankan ulang. Jangan menonaktifkan cache di seluruh project.

## Larangan khusus

- Jangan mengimpor modul server ke komponen klien.
- Jangan memakai `useEffect` untuk data yang bisa diambil di server.
- Jangan memakai `any` untuk `params` dan `searchParams`.
- Jangan meninggalkan komponen yang tidak dipakai. Hapus.
