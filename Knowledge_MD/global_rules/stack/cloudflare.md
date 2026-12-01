# Stack: Cloudflare

Cakupan: Workers, Pages, R2, KV, D1, Durable Objects, runtime edge. Cache di `caching/kv.md`, data di `database/_base.md`. Aturan umum di `Global.md`; kalau bentrok, aturan universal menang.

## Runtime dan batasan

- Tidak ada Node.js. Dilarang `Buffer` (pakai `Uint8Array`, `TextEncoder`, `btoa`), `fs`, `path` (pakai R2 atau `fetch`).
- Driver database lewat TCP dilarang di worker dan route handler. Pakai SDK berbasis HTTP.
- Setiap route handler mendeklarasikan runtime secara eksplisit.
- Bundle dijaga kecil. Satu library berat bisa menggagalkan deploy.

## Struktur khas

- `wrangler.toml` atau `wrangler.jsonc` untuk binding.
- `.dev.vars` untuk secret lokal, bukan `.env` yang ikut ter-commit.
- Nama binding sama dengan nama variabel, supaya KV, R2, dan D1 tidak tertukar.

## Bekukan yang bisa dibekukan

Tentukan kategori setiap halaman sebelum menulis kode:

| Jenis data | Tempat | Cara |
| :--- | :--- | :--- |
| isi jarang berubah: materi, pengumuman, profil publik | statis di R2 atau cache edge | render ulang saat admin menyimpan |
| peringkat, rekap, statistik | statis berjadwal | hitung berkala, bukan per request |
| data pribadi, panel admin, transaksi | database | selalu segar |

Menghitung ulang peringkat setiap request adalah pemborosan terbesar di aplikasi kecil.

## Verifikasi

- `npx wrangler dev` untuk binding lokal.
- `npx wrangler deploy --dry-run` untuk memastikan bundle lolos.
- Setelah deploy, buka satu halaman yang berubah dan satu yang tidak, untuk memastikan cache tidak salah kunci.

## Larangan khusus

- Jangan membungkus nilai environment dengan tanda kutip di panel.
- Jangan mendaftarkan path root di matcher middleware. Itu memicu loop request.
- Jangan menaruh perhitungan berat di edge per request.
- Jangan menyimpan data yang harus langsung akurat di KV. Lihat `caching/kv.md`.
