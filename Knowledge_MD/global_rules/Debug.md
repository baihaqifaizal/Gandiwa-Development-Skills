# Debug.md — cara mencari penyebab

Aturan koding di `Global.md`. Berkas ini soal cara mencari penyebab.

## 1. Baca error dulu

Pesan, stack trace, berkas dan baris. Jangan menebak sebelum itu. Tidak ada error? Cari yang berubah terakhir.

## 2. Satu perubahan, satu uji

Jangan mengubah tiga hal lalu menguji. Satu perubahan, satu uji, catat hasilnya. Teori gagal: kembalikan ke keadaan yang jalan, baru coba teori berikutnya.

## 3. Turun dari gejala ke lapisan

| Gejala | Lapisan yang dicek dulu |
| :--- | :--- |
| Halaman kosong atau memuat terus | state awal, hidrasi, data lokal |
| Form sukses tapi data tidak masuk | antrean tulis, endpoint, respons server |
| Data tersimpan tapi tampilan tidak berubah | cache, invalidasi, data yang dipakai UI |
| Ditolak tanpa alasan jelas | otorisasi, peran, validasi input |
| Jalan di lokal, gagal di produksi | environment, versi runtime, batas platform |
| Gagal hanya untuk sebagian pengguna | data pengguna, filter, izin |

## 4. Urutan periksa

Dari atas, berhenti di lapisan pertama yang gagal: UI → state → logic → akses data → penyimpanan. Cara cepat: satu log di batas tiap lapisan.

## 5. Jangan menutupi gejala

Dilarang: `try/catch` supaya error hilang, menonaktifkan validasi, `setTimeout` supaya "keburu", mengubah data agar cocok dengan kode yang salah, menghapus cache tanpa tahu sebabnya.

## 6. Batas

Tiga percobaan gagal: berhenti. Laporkan gejala, yang sudah dicoba, hipotesis terkuat, dan bukti.

## 7. Setelah selesai

- Penyebab tidak kelihatan dari kode: tulis `WHY:`.
- Masalah lain yang tidak diperbaiki: catat di `Audit/`.
- Log menyebut gejala, penyebab, perbaikan.
