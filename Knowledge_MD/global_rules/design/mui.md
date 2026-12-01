# Design: MUI

Dibaca bersama `design/_base.md`.

## Props sistem

Di MUI v6, props sistem (`mt`, `p`, `bgcolor`, `fontSize`) tidak boleh sejajar sebagai prop langsung, kecuali di `Box`. Semua dibungkus `sx`.

```tsx
// Salah
<Paper mt={2} bgcolor="background.paper">

// Benar
<Paper sx={{ mt: 2, bgcolor: 'background.paper' }}>
```

## Kartu

- Container kartu memakai `Paper`, bukan `div` bergaya.
- Jarak dalam memakai `sx` dengan nilai tema: `sx={{ p: 2 }}`, bukan `padding: '13px'`.
- Lebar responsif memakai prop `size` pada Grid, bukan media query manual.

## Warna

- Ambil dari tema: `sx={{ color: 'text.secondary' }}`, `sx={{ bgcolor: 'primary.main' }}`.
- Nilai hex di `sx` dilarang.
- Nilai yang bergantung tema memakai fungsi: `sx={{ p: (t) => t.spacing(2) }}`.

## Komponen

- Pakai komponen MUI sebelum membuat pembungkus sendiri.
- Jangan mencampur `sx` dan `styled()` untuk hal yang sama.
- Kustomisasi global lewat `theme.components`, bukan mengulang `sx` yang sama.

## Larangan

- Jangan mengimpor dari path tidak resmi `@mui/material/*/...`.
- Jangan memakai `makeStyles` (usang).
- Jangan menyetel `style` inline untuk warna atau jarak.
