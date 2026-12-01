# Stack: Python

Cakupan: skrip Python, FastAPI, Flask, pengolahan data, otomasi. Aturan umum di `Global.md`; kalau bentrok, aturan universal menang.

## 1. Lingkungan terpisah

Satu project satu virtual environment. Dependency di `pyproject.toml` atau `requirements.txt` dengan versi, tidak diinstal global.

## 2. Tipe di batas

Fungsi publik memakai type hint. Data dari luar (HTTP, berkas, database) divalidasi dengan model, bukan dipercaya sebagai `dict`.

```python
def hitung_rata_rata(nilai: list[float]) -> float: ...
```

## 3. Satu tanggung jawab per modul

Kode yang dijalankan saat impor dilarang. Eksekusi ada di `main()` atau di bawah `if __name__ == '__main__':`.

## 4. Path dan encoding

- Path dibangun dengan `pathlib`, bukan penggabungan string.
- Berkas dibuka dengan `encoding='utf-8'`.
- Jangan mengandalkan direktori kerja saat ini; hitung dari lokasi berkas.

## 5. Error

- `except` tanpa tipe dilarang.
- Tangkap error spesifik, catat dengan konteks.
- Jangan memakai `pass` sebagai pengganti penanganan.

## 6. Sumber daya

Berkas dan koneksi memakai `with`. Panggilan jaringan punya batas waktu. Jangan membuat koneksi baru di dalam perulangan.

## 7. Verifikasi

Jalankan dengan environment bersih sebelum menyatakan selesai.

## Larangan khusus

- Jangan memakai nama yang menutupi bawaan: `list`, `dict`, `id`.
- Jangan mengubah daftar saat sedang diiterasi.
- Jangan menyimpan rahasia di kode atau notebook yang ikut ter-commit.
