# ABOUT.md — gandiwa-dev-skills

## Inti dalam satu kalimat

Proyek ini bukan aplikasi yang dipakai orang untuk bekerja, melainkan buku aturan dan peta kerja untuk asisten AI — semacam SOP perusahaan, tapi isinya cara berpikir dan cara menulis kode, dan dipasang ke dalam satu proyek tertentu, bukan ke komputer secara menyeluruh.

## Masalah yang dijawab

Asisten AI punya satu kelemahan mendasar: ia tidak ingat sesi sebelumnya. Setiap kali mulai, ia seperti pegawai baru di hari pertama — tidak tahu di mana gudangnya, aturan apa yang berlaku, dan apa yang sudah dikerjakan kemarin. Akibatnya ia membaca terlalu banyak, mengarang struktur proyek, dan mengulang kesalahan yang sama.

Proyek ini memberi "pegawai baru" itu tiga hal: buku aturan, peta ruangan, dan buku harian.
Cara kerjanya, dalam bahasa manusia

Bayangkan sebuah gedung.
1. Pintu masuk. Di depan gedung ada papan bertuliskan satu perintah: "sebelum melakukan apa pun, ambil buku aturan." Papan ini selalu terbaca lebih dulu, apa pun yang diminta. Tanpa papan ini, seluruh isi gedung tidak akan pernah dibuka.
2. Resepsionis. Buku aturan pertama hanya menunjuk ke satu halaman: "baca buku induk sampai habis." Halaman ini sengaja tipis supaya tidak pernah basi.
3. Buku induk. Di sinilah semua keputusan diambil: tugas jenis apa, halaman mana yang perlu dibuka, halaman mana yang tidak. Ia juga mencatat urutan kekuatan aturan kalau ada yang bertentangan, dan menegaskan halaman mana yang tidak boleh disentuh.
4. Daftar peralatan. Untuk tugas tertentu, buku induk menyuruh membuka daftar isi dulu, bukan seluruh lemari. Setelah ketemu satu laci yang tepat, baru laci itu dibuka. Di dalamnya ada penanda singkat di tiap berkas, jadi isi berkas tidak perlu dibaca utuh hanya untuk mencari satu bagian.
5. Papan pengumuman. Ada satu baris kecil yang menyebut alat dan gaya apa yang dipakai proyek ini — misalnya gaya tampilan yang mana, jenis penyimpanan data yang mana. Jadi AI tidak menebak dari nama folder.

Tiga tombol
- Pasang lengkap — menaruh buku aturan, papan masuk, dan semua halaman kosong yang nanti diisi fakta proyek. Hanya bekerja sekali; kalau dijalankan lagi, halaman yang sudah ada tidak diganggu.
- Segarkan — mengganti buku aturan dengan edisi terbaru, tanpa menyentuh catatan proyek. Ini yang berjalan otomatis setiap kali paket diperbarui.
- Periksa — mengecek apakah papan masuk, buku induk, dan buku aturan versi terbaru masih lengkap. Kalau ada yang hilang, ia memberi tahu.
Dua rak yang berbeda
Ini bagian terpenting dari desainnya.
- Rak milik paket — buku aturan bawaan. Isinya diganti setiap ada pembaruan. Menulis catatan di sini percuma, karena akan hilang.
- Rak milik proyek — catatan pemilik proyek dan fakta proyek. Tidak pernah diganti, bahkan tidak pernah disentuh saat pembaruan.

Kalau pemilik proyek butuh aturan yang berbeda dari bawaan, ia menulis di raknya sendiri. Aturan di rak pribadi selalu menang. Ada juga satu lemari terkunci berisi catatan pribadi yang secara aturan tidak boleh dibuka AI, bahkan untuk sekadar melihat konteks.

## Hari kerja AI
Setiap sesi berjalan dengan pola yang sama: baca halaman pembuka, tentukan jenis tugas, buka daftar isi, buka satu halaman detail yang cocok, cari bagian yang relevan lewat penanda, kerjakan hanya di berkas yang sudah ketemu, perbarui catatan yang ikut berubah, lalu tambah satu baris di `Log/log.md` dan lapor tiga baris.
Laporannya sengaja pendek. Tujuannya supaya percakapan tetap jadi tempat bekerja, bukan tempat menumpahkan seluruh isi pekerjaan.
Rambu-rambu
Ada beberapa pagar yang membuat cara kerja ini tetap sehat:
- Kalau satu tugas ternyata butuh membuka lebih dari lima berkas kode, AI harus berhenti dan minta izin dulu — bukan lanjut diam-diam.
- Catatan sesi lama tidak boleh diedit atau dihapus. Kalau ada koreksi, tulis catatan baru.
- Temuan masalah tidak boleh dihapus, hanya boleh ditandai sudah diperbaiki.
- Buku aturan bawaan tidak boleh diubah; usulan perubahan disampaikan lewat percakapan.
- Tidak boleh mengklaim pekerjaan selesai tanpa menjalankan pemeriksaan yang tersedia dan melihat hasilnya sendiri.
Manfaat nyatanya
- Lebih hemat. AI membaca lebih sedikit, jadi waktu dan biaya per tugas turun.
- Lebih konsisten. Gaya penulisan kode, tampilan, dan pengelolaan data tidak berubah-ubah antar sesi.
- Tidak mengarang. Setiap bagian proyek punya catatan yang bisa dicek, bukan tebakan.
- Ada jejak. Sesi berikutnya tahu apa yang sudah dikerjakan dan apa yang sengaja belum.
- Aman diperbarui. Aturan bisa diperbarui tanpa menghapus pengetahuan tentang proyek.

## Batasnya
Ini bukan pengganti pengujian, bukan alat yang memaksa AI patuh secara otomatis, dan bukan untuk proyek sekali pakai. Ia bekerja karena AI benar-benar membaca halaman yang ditunjuk. Kalau papan masuk hilang, seluruh rantai putus dan aturan tidak pernah terbaca. Untuk proyek kecil yang selesai dalam sehari, biaya menulis dan merawat catatannya bisa lebih besar daripada manfaatnya.
Penutup

Yang dibuat proyek ini sebenarnya sederhana: satu pintu masuk, satu buku aturan, satu peta, dan satu buku harian. Semua bagian lain — pemasangan, pembaruan, pemeriksaan, larangan — hanya melayani empat hal itu. Tujuannya bukan membuat AI lebih pintar, tapi membuatnya lebih disiplin dan lebih mudah ditebak.

Dokumen ini menjelaskan paket `gandiwa-dev-skills` itu sendiri: apa isinya, untuk siapa, dan bagaimana ia bekerja dari `npm install` sampai satu sesi AI selesai mengerjakan tugas. Ini bukan `Knowledge_MD/Project/ABOUT.md` — file itu template yang disalin ke project pemakai dan diisi dengan fakta project mereka.

## Daftar Isi

1. [Ringkasan](#1-ringkasan)
2. [Masalah yang diselesaikan](#2-masalah-yang-diselesaikan)
3. [Untuk siapa](#3-untuk-siapa)
4. [Konsep inti: tiga lapis](#4-konsep-inti-tiga-lapis)
5. [Struktur repo ini](#5-struktur-repo-ini)
6. [Struktur setelah dipasang](#6-struktur-setelah-dipasang)
7. [Cara kerja CLI](#7-cara-kerja-cli)
8. [Cara kerja aturan](#8-cara-kerja-aturan)
9. [Cara kerja dokumen](#9-cara-kerja-dokumen)
10. [Alur satu sesi AI](#10-alur-satu-sesi-ai)
11. [Batas dan larangan](#11-batas-dan-larangan)
12. [Verifikasi dan laporan](#12-verifikasi-dan-laporan)
13. [Update dan versi](#13-update-dan-versi)
14. [Contoh lengkap](#14-contoh-lengkap)
15. [Masalah umum](#15-masalah-umum)

---

## 1. Ringkasan

`gandiwa-dev-skills` adalah paket aturan kerja untuk AI coding agent. Isinya bukan kode aplikasi, melainkan tiga hal:

- **Router** (`Knowledge_MD/Skill.md`) yang menentukan dokumen dan aturan mana yang dibaca untuk tiap jenis tugas.
- **Aturan** (`Knowledge_MD/global_rules/`) untuk cara menulis kode, men-debug, desain, database, cache, dan platform.
- **Kerangka dokumen project** (`Project/`, `Detail/`, `Log/`, `Audit/`, `Plans/`) supaya AI punya peta yang bisa dipercaya, bukan menebak dari nama folder.

Paket ini dipasang **per project** lewat npm, bukan global. Tujuannya satu: setiap sesi AI mulai dari konteks yang sama, membaca sedikit mungkin, dan menghasilkan perubahan yang konsisten dengan aturan project.

- Versi: `1.1.1`
- Runtime: Node.js `>= 18`
- Format: ESM (`"type": "module"`)
- Lisensi: `UNLICENSED`

## 2. Masalah yang diselesaikan

Tanpa paket ini, tiap sesi AI cenderung mengulang kesalahan yang sama:

| Gejala | Akibat |
| :--- | :--- |
| AI membaca seluruh repo untuk satu tugas kecil | Konteks habis, jawaban melebar, biaya naik |
| Aturan hanya ada di kepala user | Tiap sesi harus menjelaskan ulang |
| AI mengarang struktur project | Path salah, dokumen basi, kode tidak nyambung |
| Aturan desain/data tidak konsisten antar sesi | Tampilan dan query berbeda gaya |
| Aturan berubah tapi dokumen tidak | AI berikutnya memakai info lama |

Paket ini menjawabnya dengan tiga mekanisme: **peta dokumen** (baca daftar isi, bukan isi), **aturan berlapis** (global, varian, lalu aturan user), dan **dokumentasi yang ikut berubah** setiap kali kode berubah.

## 3. Untuk siapa

- **Developer yang memakai AI agent** di project nyata dan ingin hasilnya konsisten antar sesi.
- **Tim kecil** yang butuh satu sumber aturan, tanpa memasang tooling berat.
- **Penulis paket aturan** yang ingin aturannya bisa diperbarui tanpa menimpa catatan project.

Yang tidak cocok memakai paket ini: project sekali pakai, eksperimen yang tidak akan dirawat, atau agent yang tidak bisa membaca file di repo.

## 4. Konsep inti: tiga lapis

Alur bacanya berantai. Kalau satu mata rantai hilang, sisanya tidak pernah terbaca.

```text
AGENTS.md                 → "muat skill gandiwa sebelum apa pun"
.opencode/skills/gandiwa/SKILL.md → "baca Knowledge_MD/Skill.md sampai habis"
Knowledge_MD/Skill.md     → router: dokumen apa untuk tugas apa
Knowledge_MD/Project/STACK.md (baris "Aturan aktif") → varian aturan mana yang dipakai
```

- `AGENTS.md` adalah pintu masuk yang dibaca harness secara otomatis. Tanpa file ini, langkah pertama tidak terjadi.
- `SKILL.md` hanya berisi penunjuk. Isinya sengaja pendek supaya tidak basi.
- `Skill.md` adalah satu-satunya tempat yang tahu urutan baca, urutan kekuatan aturan, dan file mana yang boleh disentuh.
- Baris `Aturan aktif` memilih varian konkret (`design/shadcn.md`, `database/supabase.md`, dan seterusnya), jadi AI tidak menebak dari nama folder.

## 5. Struktur repo ini

Repo ini adalah **sumber paket**, bukan project yang sudah dipasang. Karena itu `Knowledge_MD/Project/` masih berisi template kosong.

```text
AGENTS.md                    pintu masuk untuk agent
README.md                    panduan pasang dan pakai
ABOUT.md                     dokumen ini
package.json                 metadata, bin, postinstall
bin/gandiwa.mjs              CLI: init, sync, doctor
Knowledge_MD/
  Skill.md                   router
  prompt.md                  bootstrap project baru
  prompt_ada.md              bootstrap project yang sudah ada kodenya
  global_rules/              aturan dari paket (ditimpa tiap update)
    Global.md                aturan koding inti (~570 token)
    Global-detail.md         penjelasan panjang, dibaca saat P3
    Debug.md                 cara mencari penyebab
    design/                  _base + _detail + shadcn | mui | tailwind
    database/                _base + supabase | indexeddb
    caching/                 _base + kv | localstorage
    stack/                   nextjs | cloudflare | vercel | netlify | nodejs | python | vanilla
  Project/                   fakta project (template di repo ini)
  Detail/                    peta folder dan file
  Log/ Audit/ Plans/         catatan sesi, temuan, rencana
  user_rules/                aturan milik user (tidak pernah ditimpa)
  CUSTOM/                    catatan pribadi user (tidak dibaca AI)
```

`package.json` hanya mengirim `bin`, `Knowledge_MD`, dan `AGENTS.md` ke npm. Folder `.opencode/` tidak ikut dikirim karena `SKILL.md` dibuat ulang oleh CLI saat dipasang.

## 6. Struktur setelah dipasang

Setelah `npm install` atau `npx gandiwa init`, project pemakai mendapat:

```text
AGENTS.md
.opencode/skills/gandiwa/SKILL.md
.opencode/skills/gandiwa/.state.json   (dibuat saat init)
node_modules/gandiwa-dev-skills/
Knowledge_MD/
  Skill.md
  global_rules/            + VERSI
  user_rules/
  Project/
  Detail/ Log/ Audit/ Plans/
  CUSTOM/
```

`AGENTS.md` dan `Knowledge_MD/` sebaiknya ikut di-commit. `node_modules/` tidak.

## 7. Cara kerja CLI

Satu file: `bin/gandiwa.mjs`. Tidak ada dependency eksternal, hanya modul `node:fs`, `node:path`, dan `node:url`.

### Perintah

| Perintah | Yang dikerjakan |
| :--- | :--- |
| `npx gandiwa init` | Pasang sekali: skill, aturan, dan semua dokumen awal |
| `npx gandiwa sync` | Perbarui `Skill.md`, `global_rules/`, `SKILL.md`, dan `VERSI` saja |
| `npx gandiwa doctor` | Periksa pemasangan, keluar dengan kode 1 kalau ada yang gagal |
| `npx gandiwa` / `--help` | Tampilkan bantuan |

Argumen pertama yang tidak berawalan `-` dianggap perintah. `--quiet` mematikan output, dipakai oleh `postinstall`.

### Menentukan root project

CLI tidak menganggap `process.cwd()` sebagai root. Urutannya:

1. Ambil `INIT_CWD` (diisi npm saat `postinstall`) lalu `process.cwd()`.
2. Buang kandidat yang berada di dalam folder paket sendiri.
3. Dari tiap kandidat, naik maksimal 12 tingkat sampai menemukan folder berisi `package.json` yang bukan `node_modules` dan bukan folder paket.
4. Kalau tidak ketemu, pakai `process.cwd()`.

Alasannya: saat `postinstall`, `cwd` ada di dalam `node_modules`, sedangkan file harus ditulis ke root project pemakai.

Kalau CLI dijalankan di dalam paketnya sendiri, ia berhenti dengan pesan `Dilewati: dijalankan di dalam paketnya sendiri.` Ini mencegah repo sumber menimpa template-nya sendiri.

### Apa yang selalu ditimpa

```text
Knowledge_MD/Skill.md
Knowledge_MD/global_rules/
Knowledge_MD/global_rules/VERSI
.opencode/skills/gandiwa/SKILL.md
```

Caranya `rm -rf` lalu salin ulang, jadi file yang dihapus dari paket ikut hilang di project. Ini disengaja: folder itu milik paket, bukan milik project.

### Apa yang hanya ditulis sekali

Daftar `SEKALI` disalin hanya kalau file tujuannya belum ada:

```text
Knowledge_MD/Project/README.md
Knowledge_MD/Project/ABOUT.md
Knowledge_MD/Project/STACK.md
Knowledge_MD/Detail/folder.md
Knowledge_MD/Detail/detail_TEMPLATE.md
Knowledge_MD/Log/TEMPLATE.md
Knowledge_MD/Audit/TEMPLATE.md
Knowledge_MD/Plans/PLAN_TEMPLATE.md
Knowledge_MD/CUSTOM/JANGAN_DIBACA_AI.md
Knowledge_MD/user_rules/_CONTOH.md
Knowledge_MD/prompt.md
Knowledge_MD/prompt_ada.md
```

### Kunci idempotensi: `.state.json`

`init` menulis `.opencode/skills/gandiwa/.state.json` berisi versi dan waktu pemasangan. Kalau file itu sudah ada, `init` berperilaku seperti `sync` dan **tidak** menyalin ulang dokumen sekali-pakai. Efeknya:

- File yang sengaja dihapus user (`prompt.md`, `_CONTOH.md`) tidak hidup lagi.
- Menjalankan `init` dua kali tidak merusak dokumen project.
- `npm update` hanya menyegarkan aturan, bukan mengembalikan template.

### `AGENTS.md`

- Kalau belum ada: dibuat dengan judul `# Instruksi project` dan empat baris instruksi.
- Kalau sudah ada dan memuat penanda `Knowledge_MD/Skill.md`: dilewati.
- Kalau sudah ada tapi belum memuat penanda: empat baris instruksi ditambahkan di akhir, isi lama tidak dihapus.

### `doctor`

Memeriksa enam hal, lalu satu peringatan tambahan:

```text
[ok]  AGENTS.md memuat instruksi
[ok]  Knowledge_MD/Skill.md
[ok]  Skill .opencode/skills/gandiwa/SKILL.md
[ok]  Folder user_rules
[ok]  .opencode/skills/gandiwa/.state.json ada (commit berkas ini; kalau hilang, init menyalin ulang dokumen awal)
[ok]  global_rules versi 1.1.1
```

- Kalau versi terpasang berbeda dari versi paket, pesan menyuruh menjalankan `npx gandiwa sync`.
- Kalau folder lama `Knowledge_MD/Rules` masih ada, muncul peringatan karena nama barunya `global_rules`.
- Kode keluar `0` kalau semua lolos, `1` kalau ada yang gagal.

### `postinstall`

`npm install` otomatis menjalankan `node bin/gandiwa.mjs sync --quiet`. Artinya aturan langsung terpasang tanpa langkah manual. `init` tetap perlu dijalankan sekali kalau ingin dokumen project dan `AGENTS.md`.

## 8. Cara kerja aturan

### Urutan kekuatan

Kalau dua aturan bertentangan, yang lebih atas menang.

| Urutan | Sumber | Penulis | Umur |
| :--- | :--- | :--- | :--- |
| 1 | `user_rules/*.md` | user | tetap |
| 2 | `global_rules/Global.md`, `global_rules/Debug.md` | paket | diganti tiap update |
| 3 | `global_rules/<domain>/_base.md` + satu varian | paket | diganti tiap update |
| 4 | `global_rules/stack/<platform>.md` | paket | diganti tiap update |

Kalau `user_rules/` menimpa aturan global, laporan sesi harus menulis `Override: <file global> → user_rules/<file>`.

### Pola `_base` + varian

Tiap domain punya satu aturan dasar dan beberapa varian. Varian menambahkan; kalau lebih spesifik, varian menimpa bagian yang sama.

| Domain | Dasar | Varian |
| :--- | :--- | :--- |
| Desain | `design/_base.md` + `design/_detail.md` | `shadcn.md`, `mui.md`, `tailwind.md` |
| Database | `database/_base.md` | `supabase.md`, `indexeddb.md` |
| Cache | `caching/_base.md` | `kv.md`, `localstorage.md` |
| Platform | — | `nextjs.md`, `cloudflare.md`, `vercel.md`, `netlify.md`, `nodejs.md`, `python.md`, `vanilla.md` |

Varian yang aktif ditulis di baris `Aturan aktif` pada `Project/STACK.md`, lengkap dari root, misalnya:

```text
global_rules/design/shadcn.md, global_rules/database/supabase.md,
global_rules/caching/kv.md, global_rules/stack/nextjs.md
```

Kalau baris itu kosong, AI menentukan dari isi `STACK.md` dan menyebut pilihannya di laporan. Kalau platform belum punya file, AI memakai `_base.md` dan mengusulkan file baru — tidak membuatnya sendiri.

### Isi aturan global

| File | Isi |
| :--- | :--- |
| `Global.md` | Aturan koding inti: ukuran berkas, fungsi, pemisahan state/logic/UI, dependensi, error handling, tipe, komentar, verifikasi |
| `Global-detail.md` | Penjelasan dan contoh: tabel penamaan, konstanta, struktur, tag komentar lengkap, prinsip 10 detik |
| `Debug.md` | Baca error dulu, satu perubahan satu uji, turun per lapisan, jangan menutupi gejala, berhenti setelah tiga percobaan |
| `design/_base.md` | Tema, warna berbasis peran, komponen bersama, empat keadaan tampilan, aksesibilitas, larangan |
| `design/_detail.md` | Tabel lapis tema, bentuk halaman, skala spasi, gerak, responsif |
| `database/_base.md` | Satu pintu akses, kolom jangkar, hapus lunak, validasi di batas, resolusi konflik, migrasi, larangan query |
| `caching/_base.md` | Simpan lama hapus saat tulis, invalidasi setelah sukses, kunci berprefix, yang tidak boleh di-cache, ukur dulu |

### `user_rules/`

- Satu file satu topik, nama bebas berakhiran `.md`.
- File berawalan `_` diabaikan (dipakai untuk contoh dan catatan).
- Sebut aturan global mana yang diganti, kalau ada.
- Jangan menyalin isi `global_rules/`, jangan menulis aturan yang tidak bisa dicek, jangan menyimpan rahasia.

AI hanya boleh **mengusulkan** isi `user_rules/` lewat chat. Folder itu milik user.

## 9. Cara kerja dokumen

### Peta

| Dokumen | Isi | Siapa yang menulis |
| :--- | :--- | :--- |
| `Project/README.md` | Project ini apa, fitur, stack, status | AI, sekali saat bootstrap |
| `Project/ABOUT.md` | Pengguna, alur pakai, hak akses | AI, sekali saat bootstrap |
| `Project/STACK.md` | Cara kerja tiap fitur + baris `Aturan aktif` | AI, diperbarui saat fitur berubah |
| `Detail/folder.md` | Peta folder tingkat atas | AI |
| `Detail/detail_<folder>.md` | Daftar file dan kegunaannya | AI |
| `Log/log.md` | Catatan perubahan, satu baris per sesi | AI, ditambah di akhir |
| `Audit/audit_<nomor>_<judul>.md` | Temuan, sudah atau belum diperbaiki | AI, kalau ada temuan |
| `Plans/<nama-fitur>.md` | Rencana pekerjaan besar | AI, sebelum mulai |
| `CUSTOM/` | Catatan pribadi user | User. AI tidak membuka |

### Daftar isi, bukan isi

Setiap dokumen punya pintu masuk yang murah dibaca:

- `Detail/` → buka `folder.md` dulu, lalu satu `detail_*.md` yang cocok.
- `Detail/detail_*.md` → satu baris per berkas.
- Kode → tag `@function` dan `@description` di header, bukan membaca file utuh.
- `Project/STACK.md` → judul tiap fitur.
- `Log/`, `Audit/`, `Plans/` → nama filenya.

### Tag komentar

Header berkas cukup `@file` dan `@description`. Fungsi publik cukup `@function`, `@description`, dan `@usedBy`. Tag `@param`, `@returns`, `@sideEffects`, `@throws`, `@calls` hanya ditambahkan kalau tidak jelas dari nama atau ada efek samping. Semua tag harus bisa dicari dengan grep; kalau tidak, dianggap tidak ada.

## 10. Alur satu sesi AI

Berlaku untuk semua jenis permintaan. Pemicu membaca aturan koding adalah **apakah berkas akan diubah** dan **seberapa besar perubahan**, bukan jenis kalimatnya. Paket ditentukan sebelum perubahan pertama.

| Paket | Pemicu | Wajib dibaca |
| :--- | :--- | :--- |
| **P0 Tanya** | tidak mengubah berkas | `Skill.md` |
| **P1 Sunting** | 1–2 berkas, tanpa struktur baru | `Skill.md` + `Global.md` + satu `detail_*.md` |
| **P2 Fitur** | berkas baru, alur baru, atau >2 berkas | P1 + bagian fitur `STACK.md` + varian domain |
| **P3 Periksa** | audit atau refactor menyeluruh | `Global.md` + `*_detail.md` + semua `detail_*.md` |

Sesi tanya (P0) tidak membaca aturan koding. Sesi koding (P1–P3) wajib membaca `Global.md`.

### Alur

1. **Baca `Skill.md`.**
2. **Tentukan paket** dan varian dari `Aturan aktif`.
3. **Baca daftar isi, bukan isi.** Peta: `Detail/folder.md` → satu `detail_*.md`.
4. **Kerjakan** hanya di berkas yang sudah ketemu.
5. **Perbarui** header berkas yang berubah, lalu indeks `Detail/` kalau daftar berkas berubah.
6. **Tambah satu baris log**, lalu lapor tiga baris.

P0 berhenti di langkah 2. P3 menambah: baca semua indeks dan catat temuan di `Audit/`.

### Jenis permintaan (P1 dan P2)

| Permintaan | Tambahan wajib | Baca jika perlu |
| :--- | :--- | :--- |
| Ubah fitur | `STACK.md` bagian fitur, satu `detail_*.md` | `README.md` |
| Fitur baru | `README.md`, `STACK.md`, satu `detail_*.md` | `Plans/` |
| Desain/UI | `design/_base.md` + satu varian, satu `detail_*.md` | `design/_detail.md` untuk halaman baru |
| Database/query | `database/_base.md` + satu varian, satu `detail_*.md` | `caching/` |
| Cache/performa | `caching/_base.md` + satu varian | `stack/` |
| Bug | `Debug.md`, satu `detail_*.md`, header fungsi | 3 `Audit/` terbaru |
| Deploy | `stack/<platform>.md` | `STACK.md` |

`Global.md` sudah wajib di P1–P3, jadi tidak diulang.

### Hemat token

- Cari dengan grep, lalu baca 30 baris di sekitar hasil. Jangan buka berkas utuh.
- `STACK.md`: grep judul fitur, baca bagian itu saja. Berkas di atas 300 baris: header dan bagian yang cocok saja.
- Jangan membaca ulang berkas yang sudah dibaca di sesi ini.
- Output verifikasi: 20 baris terakhir atau bagian yang gagal saja.
- Berkas detail maksimal 60 baris; tepatkan satu baris per berkas.
- Komentar ringkas: header 2 tag, fungsi publik 3 tag, sisanya hanya kalau perlu.

### Bootstrap sekali di awal

- **Project baru, belum ada kode:** baca `prompt.md`. AI bertanya empat hal (project apa dan untuk siapa, fitur utama, stack, batasan), lalu mengisi `README.md`, `ABOUT.md`, `STACK.md`, menulis `Aturan aktif`, dan satu baris di `Log/log.md`. Tidak menulis kode.
- **Project sudah ada kodenya:** baca `prompt_ada.md`. AI memetakan repo, menentukan stack dari bukti, mengisi dokumen dari kenyataan, dan membuat `Detail/detail_<folder>.md` maksimal 10 berkas, 60 baris per berkas. Tidak mengubah kode.

Kedua file prompt dihapus manual setelah dokumen terisi.

## 11. Batas dan larangan

Batas ini yang membuat konteks tetap kecil dan dokumen tetap jujur.

- **Batas 5 file kode.** Kalau satu tugas butuh membuka lebih dari 5 file kode, AI berhenti dan melapor: file apa saja dan kenapa. Dokumen aturan dan `Detail/` tidak dihitung.
- **`CUSTOM/` tidak dibuka**, walau untuk konteks.
- **`global_rules/` tidak diedit.** Folder itu ditimpa tiap update; perubahan di sana hilang tanpa jejak. Kebutuhan berbeda ditulis di `user_rules/`.
- **`user_rules/` tidak ditulis AI.** Hanya diusulkan lewat chat.
- **`Skill.md` tidak diedit.**
- **Log lama tidak diedit atau dihapus.** Koreksi ditambahkan sebagai baris baru di `Log/log.md`.
- **Audit tidak menghapus temuan.** Hanya `- [ ]` menjadi `- [x]` dan menambah baris perbaikan.
- **File baru hanya boleh** `Detail/detail_<folder>.md`, `Plans/<nama-fitur>.md`, `Audit/audit_<nomor>_<judul>.md`, dan `Log/log.md`.
- **Tidak membuat file atau folder lain** di dalam `Detail/`, `Log/`, `Audit/`, `Plans/`.
- **Tidak menghapus file MD apa pun.**
- **Template `*_TEMPLATE.md` hanya dibaca lalu disalin**, bukan dokumen aktif.

Nomor audit diambil dari nama berkas yang ada (angka terbesar + 1). Log tidak bernomor; urutannya dari waktu.

## 12. Verifikasi dan laporan

Sebelum menyatakan selesai, AI menjalankan pemeriksaan yang tersedia, berurutan sampai yang pertama gagal: type check, lint, test, build. Kalau tidak ada test, AI menulis cara cek manual di laporan dan melakukannya.

Larangan: mengklaim selesai tanpa melihat output, mematikan lint, menghapus test, atau memperbaiki diam-diam masalah di luar tugas.

Format laporan di chat sengaja pendek:

```text
Updated: <berkas> — <satu baris>
Docs: <berkas dokumen> | tidak ada perubahan
Verify: <yang dicek> — <hasilnya>
```

Log tidak diulang di laporan; sudah tercatat di `Log/log.md`.

## 13. Update dan versi

```bash
npm update gandiwa-dev-skills
npx gandiwa doctor
```

- Versi paket ada di `package.json`.
- Versi aturan terpasang dicatat di `Knowledge_MD/global_rules/VERSI`.
- `sync` menulis ulang `VERSI`, jadi `doctor` bisa mendeteksi aturan yang tertinggal.
- Update hanya menyentuh `Skill.md`, `global_rules/`, `SKILL.md`, dan `VERSI`. Dokumen project dan `user_rules/` tidak tersentuh.

## 14. Contoh lengkap

Skenario: project Next.js yang sudah jalan, ingin memakai paket ini.

```bash
# 1. Pasang. postinstall menjalankan sync.
npm install -D github:USER/gandiwa-dev-skills

# 2. Pasang dokumen awal satu kali.
npx gandiwa init

# 3. Isi dokumen dari kode yang ada.
#    Di sesi AI: "baca Knowledge_MD/prompt_ada.md"
#    AI memetakan repo, mengisi README/ABOUT/STACK, memilih Aturan aktif,
#    membuat Detail/, menambah satu baris Log/log.md.

# 4. Hapus prompt_ada.md setelah dokumen terisi.
```

Setelah itu, setiap sesi berjalan begini:

1. `AGENTS.md` menyuruh agent memuat skill `gandiwa`.
2. `SKILL.md` menyuruh membaca `Skill.md`.
3. `Skill.md` mengarahkan ke `STACK.md` untuk aturan aktif.
4. User minta fitur. AI membuka `Detail/folder.md`, satu `detail_*.md`, lalu file yang benar-benar perlu.
5. AI mengubah kode sesuai `Global.md` dan varian yang aktif.
6. AI memperbarui header komentar dan `Detail/`, lalu menambah satu baris di `Log/log.md`.
7. AI melapor tiga baris.

## 15. Masalah umum

| Gejala | Penyebab | Perbaikan |
| :--- | :--- | :--- |
| AI tidak membaca aturan sama sekali | `AGENTS.md` tidak ada atau tidak memuat penanda `Knowledge_MD/Skill.md` | Jalankan `npx gandiwa init` |
| Aturan tidak terbaru | `postinstall` tidak jalan atau paket belum di-update | `npm update` lalu `npx gandiwa sync` |
| Dokumen project tertimpa | Seharusnya tidak terjadi; `init` hanya menulis sekali | Cek `.opencode/skills/gandiwa/.state.json` |
| `prompt.md` muncul lagi setelah dihapus | `init` dijalankan sebelum `.state.json` ada | Biarkan; setelah state ada, file tidak kembali |
| Peringatan `Knowledge_MD/Rules` | Folder lama dari versi sebelumnya | Hapus folder lama, pakai `global_rules/` |
| AI membaca terlalu banyak file | Batas 5 file tidak dipatuhi | Ingatkan lewat `user_rules/` atau tegur di sesi |
| Aturan project hilang tiap update | Ditulis di `global_rules/` | Pindahkan ke `user_rules/` |

---

Ringkasnya: paket ini membuat AI masuk lewat satu pintu (`AGENTS.md`), membaca satu router (`Skill.md`), memakai aturan yang dipilih project, dan meninggalkan jejak yang bisa dibaca sesi berikutnya. Semua mekanisme lain melayani empat langkah itu.
