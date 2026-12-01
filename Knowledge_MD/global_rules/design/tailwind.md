# Design: Tailwind

Dibaca bersama `design/_base.md`. Untuk kelas token dan komponen shadcn, lihat `design/shadcn.md`.

## Sintaks v4

| Salah | Benar |
| :--- | :--- |
| `bg-gradient-to-br` | `bg-linear-to-br` |
| `flex-grow` | `grow` |
| `aspect-[4/3]` | `aspect-4/3` |
| `backdrop-blur-[4px]` | `backdrop-blur-xs` |

## Nilai sembarang

`w-[317px]` atau `text-[13px]` hanya kalau tidak ada kelas resmi yang setara. Kalau sering muncul, jadikan token tema.

## Urutan kelas

Layout, jarak, warna, teks, efek.

```tsx
className="flex flex-col gap-4 rounded-lg border border-border bg-card p-4 text-sm text-foreground"
```

## Larangan

- Kelas dobel: `border-border border-border`.
- Kelas kondisional panjang tanpa `cn()` atau penggabung sejenis.
- `!important` untuk menimpa komponen bersama. Perbaiki komponennya.
- Nilai warna mentah di luar lapis tema.
