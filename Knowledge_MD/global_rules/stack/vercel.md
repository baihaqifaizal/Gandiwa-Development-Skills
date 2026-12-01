# Stack: Vercel

Cakupan: deployment Next.js atau Node.js di Vercel, serverless function, edge function, environment. Aturan umum di `Global.md`; kalau bentrok, aturan universal menang.

## 1. Tentukan runtime per fungsi

Route yang butuh Node API (berkas, buffer, library native) menyatakan runtime Node eksplisit. Fungsi ringan boleh edge, tapi uji dulu, jangan menebak.

## 2. Batas waktu

Fungsi punya batas durasi. Pekerjaan panjang — unggah, ekspor, pengiriman massal — pindahkan ke antrean atau pecah. Jangan menunggu di dalam request.

## 3. Environment

- Rahasia hanya di dashboard, jangan di berkas yang ikut ter-commit.
- Variabel untuk browser wajib berprefix publik dan memang boleh dilihat.
- Perbedaan nilai preview dan production adalah bug yang paling sulit dilacak. Sebut lingkungannya di log.

## 4. Build

- Build harus lulus di mesin bersih, bukan hanya lokal yang punya cache.
- Jangan menambah dependency yang hanya dipakai di mesin pengembang.
- Build lambat: periksa berapa banyak halaman yang dirender statis.

## 5. Revalidasi

Data yang berubah memakai revalidasi berdasarkan jalur atau waktu. Jangan mengandalkan deploy ulang.

## Larangan khusus

- Jangan menyimpan berkas unggahan di sistem berkas fungsi. Hilang saat fungsi berhenti.
- Jangan memakai koneksi database tanpa pool di lingkungan serverless.
- Jangan menaruh kredensial di variabel berprefix publik.
