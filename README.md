# gandiwa-dev-skills

Aturan kerja untuk AI, dipasang **per project** lewat npm. Bukan global.

Isinya: satu file router (`Skill.md`), aturan kode, aturan desain, data, cache, dan stack, plus kerangka dokumen project. Setelah dipasang, setiap sesi AI membaca router dulu, lalu hanya aturan yang relevan dengan tugas. Tidak ada yang membaca seluruh isi folder.

## Pasang

Dari GitHub, tanpa perlu publish ke npm:

```bash
npm install -D github:USER/gandiwa-dev-skills
```

Atau dari folder lokal saat masih dikembangkan:

```bash
npm install -D ../gandiwa-dev-skills
```

`postinstall` menjalankan `gandiwa sync`, jadi aturan langsung masuk. Untuk pemasangan awal lengkap dengan dokumen project:

```bash
npx gandiwa init
```

Lalu ikuti satu dari dua ini:

- Project baru, belum ada kode: `baca Knowledge_MD/prompt.md`
- Project sudah jalan: `baca Knowledge_MD/prompt_ada.md`

Setelah dokumen terisi, hapus file prompt yang tadi dipakai.

## Perintah

| Perintah | Fungsi |
| :--- | :--- |
| `npx gandiwa init` | Pasang sekali: skill, aturan, dan semua dokumen awal |
| `npx gandiwa sync` | Perbarui `Skill.md` dan `global_rules/` saja |
| `npx gandiwa doctor` | Periksa pemasangan |

## Yang ditimpa, yang tidak

Selalu ditimpa saat `npm update`:

- `Knowledge_MD/Skill.md`
- `Knowledge_MD/global_rules/`
- `.opencode/skills/gandiwa/SKILL.md`

Tidak pernah ditimpa, bahkan oleh `init`:

- `Knowledge_MD/Project/`
- `Knowledge_MD/Detail/`, `Log/`, `Audit/`, `Plans/`
- `Knowledge_MD/CUSTOM/`
- `Knowledge_MD/user_rules/`
- `AGENTS.md` — hanya ditambah kalau blok instruksinya belum ada

## Dua lapis aturan

| Lapis | Isi | Siapa menulis | Umur |
| :--- | :--- | :--- | :--- |
| `user_rules/` | aturan khusus project | user | tetap, tidak pernah ditimpa |
| `global_rules/` | aturan dari paket | paket | diganti tiap update |

`user_rules/` menang atas `global_rules/`. Kalau kamu butuh aturan yang berbeda dari bawaan, tulis di sana, jangan di `global_rules/` — folder itu akan tertimpa.

Contohnya ada di `Knowledge_MD/user_rules/_CONTOH.md`.

## Struktur project setelah dipasang

```text
AGENTS.md
.opencode/skills/gandiwa/SKILL.md
node_modules/gandiwa-dev-skills/
Knowledge_MD/
  Skill.md              dari paket
  global_rules/         dari paket
  user_rules/           milikmu
  Project/              fakta project
  Detail/ Log/ Audit/ Plans/ CUSTOM/
```

`AGENTS.md` dan `Knowledge_MD/` sebaiknya ikut di-commit. `node_modules/` tidak.

## Update

```bash
npm update gandiwa-dev-skills
npx gandiwa doctor
```

Versi aturan yang terpasang tercatat di `Knowledge_MD/global_rules/VERSI`.

## Cara kerjanya

1. `AGENTS.md` menyuruh AI memuat skill `gandiwa` di awal sesi.
2. Skill menunjuk ke `Knowledge_MD/Skill.md`.
3. `Skill.md` menentukan dokumen apa yang dibaca untuk jenis tugas itu.
4. Baris `Aturan aktif` di `Knowledge_MD/Project/STACK.md` memilih varian aturan yang dipakai project.

Tanpa langkah 1, sisanya tidak akan pernah terbaca. Itu sebabnya `AGENTS.md` wajib ada di root project.
