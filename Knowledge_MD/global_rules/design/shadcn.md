# Design: shadcn + Tailwind

Dibaca bersama `design/_base.md`.

## Token dan kelas

| Peran | Kelas |
| :--- | :--- |
| latar halaman, kartu, popup | `bg-background`, `bg-card`, `bg-popover` |
| teks utama, sekunder | `text-foreground`, `text-muted-foreground` |
| di atas warna aksi | `text-primary-foreground` |
| aksi utama, sekunder | `bg-primary`, `bg-secondary` |
| bahaya, sukses, peringatan, info | `bg-destructive`, `bg-success`, `bg-warning`, `bg-info` |
| nonaktif | `bg-muted`, `text-muted` |
| hover | `hover:bg-accent` |
| garis | `border-border`, `border-input` |
| cincin fokus | `ring-ring` |

Dilarang:

```tsx
className="text-white"                            // → text-primary-foreground
className="bg-blue-600"                           // → bg-primary
className="text-gray-500"                         // → text-muted-foreground
style={{ color: 'hsl(var(--primary))' }}          // → class="text-primary"
className="text-foreground dark:text-foreground"  // → cukup text-foreground
```

## Komponen wajib

| Elemen | Komponen | Import |
| :--- | :--- | :--- |
| tombol | `Button` | `@/components/ui/button` |
| input, textarea | `Input`, `Textarea` | `@/components/ui/input`, `.../textarea` |
| dropdown | `Select` | `@/components/ui/select` |
| kartu | `Card` | `@/components/ui/card` |
| dialog | `Dialog` | `@/components/ui/dialog` |
| status | `Badge` | `@/components/ui/badge` |
| tabel | `Table` | `@/components/ui/table` |
| label | `Label` | `@/components/ui/label` |

`<select>`, `<textarea>`, `<img>` native dilarang. `img` diganti `Image` dari `next/image` dengan `width`, `height`, dan `unoptimized` kalau konfigurasi global memang begitu.

## Animasi dan responsif

- Semua `@keyframes` di `motion.css`. Inline `<style>` dilarang.
- Semua utility responsif dari `responsive.css`.
- Safe area memakai `pt-safe` / `pb-safe`, bukan angka.
- `animate-spin` dan `animate-pulse` bawaan Tailwind diizinkan.

## White-label

- Target ganti tema: `lib/theme/custom/custom.css`.
- Urutan import enam lapis tidak boleh berubah.
- `base.css` dan `schoolos.css` tidak boleh diedit.

## Checklist

Tidak ada warna hardcoded, `hsl(var(...))` di komponen, `dark:*` redundan, elemen form native tanpa wrapper, `@keyframes` inline, kelas dobel, dan keempat keadaan tampilan wajib ada.

## Pengecualian yang boleh

`text-white` di atas latar gelap solid, `animate-spin`, `animate-pulse`, opacity modifier seperti `bg-primary/10`, dan `border-l-4` pada komponen status yang punya alasan jelas.
