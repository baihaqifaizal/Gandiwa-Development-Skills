# Stack — <Nama Project>

<Kalimat pembuka: aplikasi ini jalan di atas stack apa, dan prinsip utamanya apa.>

**Aturan aktif:** <diisi saat bootstrap>

<Baris di atas berisi daftar aturan yang dipakai, ditulis lengkap dari root project, misal `global_rules/stack/nextjs.md`, `global_rules/database/supabase.md`, `global_rules/design/shadcn.md`. Jangan menyebut berkas yang tidak ada. Domain yang tidak dipakai ditulis `<domain>: tidak ada`, misal `database: tidak ada`.>

## Ringkasan

- **Runtime:** <misal Cloudflare Workers / Node.js / browser>
- **Bahasa:** <misal TypeScript, Python>
- **Framework:** <misal Next.js, Vite, FastAPI>
- **Database:** <misal Supabase Postgres, SQLite>
- **Penyimpanan berkas:** <misal R2, S3, lokal>

## Cara kerja per fitur

Satu fitur maksimal 4 baris. Kalau fitur lebih dari 15, kelompokkan per modul dengan subjudul `### <Modul>`.

### <Nama fitur>

- **Alur:** <dari klik pengguna sampai data tersimpan>
- **Berkas:** `<path>`, `<path>`
- **Catatan:** <tabel atau penyimpanan yang dipakai, batasan, hal yang mudah salah>

### <Nama fitur>

- **Alur:** <dari klik pengguna sampai data tersimpan>
- **Berkas:** `<path>`, `<path>`
- **Catatan:** <tabel atau penyimpanan yang dipakai, batasan, hal yang mudah salah>

## Batasan teknis

- <Misal: tidak boleh pakai fs di runtime edge>
- <Misal: semua mutasi lewat antrean lokal>
