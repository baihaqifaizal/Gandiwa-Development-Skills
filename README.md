# gandiwa-dev-skills

**🇮🇩 [Bahasa Indonesia](#-bahasa-indonesia) · 🇬🇧 [English](#-english)**

---

# 🇮🇩 Bahasa Indonesia

Aturan kerja untuk AI coding agent, dipasang **per project** lewat npm. Bukan global.

Isinya: satu file router (`Skill.md`), aturan kode, aturan desain, data, cache, dan stack, plus kerangka dokumen project. Setelah dipasang, setiap sesi AI membaca router dulu, lalu hanya aturan yang relevan dengan tugas. Tidak ada yang membaca seluruh isi folder.

## Prasyarat

- Node.js 18 atau lebih baru
- Git (npm memakainya untuk mengambil paket dari GitHub)

## Pasang

Jalankan **satu per satu**, jangan ditempel sekaligus:

```bash
npm install -D github:baihaqifaizal/Gandiwa-Development-Skills
```

Tunggu sampai selesai tanpa error, lalu:

```bash
npx gandiwa init
npx gandiwa doctor
```

`npm install` menjalankan `postinstall` (`gandiwa sync`), jadi `Skill.md`, `global_rules/`, dan skill langsung masuk. `init` melengkapinya dengan `AGENTS.md` dan semua dokumen awal. `doctor` memastikan semuanya terpasang.

> **Urutannya penting.** `npx gandiwa ...` hanya jalan kalau paketnya sudah terpasang di project. Kalau dijalankan lebih dulu, npx mencari paket `gandiwa` di registry npm dan gagal dengan `E404`.

Setelah itu, minta AI mengisi dokumen project. Pilih satu:

- Project baru, belum ada kode: `baca Knowledge_MD/prompt.md`
- Project sudah jalan: `baca Knowledge_MD/prompt_ada.md`

Periksa hasilnya (terutama baris `Aturan aktif` dan path di `Detail/`), lalu **hapus file prompt yang tadi dipakai**.

Opsional, mengunci ke versi tertentu (kalau tag-nya tersedia):

```bash
npm install -D github:baihaqifaizal/Gandiwa-Development-Skills#v1.1.1
```

## Update

```bash
npm update gandiwa-dev-skills
npx gandiwa doctor
```

Nama paketnya `gandiwa-dev-skills` (sesuai `package.json`), bukan nama repo. Kalau `npm update` tidak menarik commit terbaru, jalankan ulang perintah `npm install -D github:...` di atas. `postinstall` otomatis menjalankan `sync`, jadi aturan ikut terbarui. Dokumen project dan `user_rules/` tidak disentuh.

Versi aturan yang terpasang tercatat di `Knowledge_MD/global_rules/VERSI`.

## Perintah

| Perintah             | Fungsi                                                          |
| -------------------- | --------------------------------------------------------------- |
| `npx gandiwa init`   | Pasang sekali: skill, aturan, `AGENTS.md`, dan dokumen awal      |
| `npx gandiwa sync`   | Perbarui `Skill.md`, `global_rules/`, dan `SKILL.md` saja        |
| `npx gandiwa doctor` | Periksa pemasangan (kode keluar 1 kalau ada yang belum beres)    |

## Yang ditimpa, yang tidak

Selalu ditimpa saat `sync` atau `npm update`:

- `Knowledge_MD/Skill.md`
- `Knowledge_MD/global_rules/`
- `.opencode/skills/gandiwa/SKILL.md`

Tidak pernah ditimpa, bahkan oleh `init`:

- `Knowledge_MD/Project/`
- `Knowledge_MD/Detail/`, `Log/`, `Audit/`, `Plans/`
- `Knowledge_MD/CUSTOM/` (catatan pribadi)
- `Knowledge_MD/user_rules/`
- `AGENTS.md`, hanya ditambah kalau blok instruksinya belum ada

## Dua lapis aturan

| Lapis           | Isi                   | Siapa menulis | Umur                        |
| --------------- | --------------------- | ------------- | --------------------------- |
| `user_rules/`   | aturan khusus project | user          | tetap, tidak pernah ditimpa |
| `global_rules/` | aturan dari paket     | paket         | diganti tiap update         |

`user_rules/` menang atas `global_rules/`. Kalau butuh aturan yang berbeda dari bawaan, tulis di `user_rules/`, jangan di `global_rules/` karena akan tertimpa. Contohnya ada di `Knowledge_MD/user_rules/_CONTOH.md`.

Urutan kekuatan lengkap (kalau bertentangan, yang atas menang):

1. `user_rules/*.md`
2. `global_rules/Global.md` dan `Debug.md`
3. `global_rules/<domain>/_base.md` + satu varian
4. `global_rules/stack/<platform>.md`

## Paket baca

AI memilih paket sesuai tugas, supaya hanya membaca yang perlu:

| Paket          | Kapan                                     | Dibaca                                               |
| -------------- | ----------------------------------------- | ---------------------------------------------------- |
| **P0 Tanya**   | tidak mengubah berkas                     | `Skill.md`                                           |
| **P1 Sunting** | 1–2 berkas, tanpa struktur baru           | + `Global.md` + satu `detail_*.md`                   |
| **P2 Fitur**   | berkas baru, alur baru, atau lebih dari 2 | + `STACK.md` bagian fitur + varian domain            |
| **P3 Periksa** | audit atau refactor menyeluruh            | `Global.md` + `*_detail.md` + semua `detail_*.md`                 |

## Baris `Aturan aktif`

Di `Knowledge_MD/Project/STACK.md` ada baris `Aturan aktif` yang memilih varian aturan project. Contoh:

```text
global_rules/stack/nextjs.md, global_rules/database/supabase.md, global_rules/design/shadcn.md, caching: tidak ada
```

- Domain yang tidak dipakai ditulis `<domain>: tidak ada`.
- Placeholder `<...>` dianggap belum diisi.

## Struktur project setelah dipasang

```text
AGENTS.md
.opencode/skills/gandiwa/SKILL.md
.opencode/skills/gandiwa/.state.json
node_modules/gandiwa-dev-skills/
Knowledge_MD/
  Skill.md              dari paket
  global_rules/         dari paket
  user_rules/           milikmu
  Project/              fakta project
  Detail/ Log/ Audit/ Plans/ CUSTOM/
```

Yang sebaiknya di-commit: `AGENTS.md`, `Knowledge_MD/`, dan `.opencode/skills/gandiwa/` **termasuk `.state.json`**. Berkas itu penanda bahwa `init` sudah pernah jalan. Tanpanya, `init` di clone baru menyalin ulang dokumen awal (`prompt.md` dan lainnya). `node_modules/` jangan di-commit.

## Cara kerjanya

1. `AGENTS.md` menyuruh AI memuat skill `gandiwa` di awal sesi.
2. Skill menunjuk ke `Knowledge_MD/Skill.md`.
3. `Skill.md` menentukan dokumen apa yang dibaca untuk jenis tugas itu.
4. Baris `Aturan aktif` di `Project/STACK.md` memilih varian aturan yang dipakai project.

Tanpa langkah 1, sisanya tidak akan pernah terbaca. Itu sebabnya `AGENTS.md` wajib ada di root project.

## Mengatasi masalah

| Gejala | Penyebab dan solusi |
| ------ | ------------------- |
| `npm error 404 ... registry.npmjs.org/gandiwa` | `npx gandiwa` dijalankan sebelum paket terpasang. Jalankan `npm install -D github:baihaqifaizal/Gandiwa-Development-Skills` dulu. |
| Prompt `>>` muncul di PowerShell | Dua perintah tertempel sekaligus. Jalankan satu baris per satu. |
| `Warning: Ignoring extra certs from ...` | Variabel `NODE_EXTRA_CA_CERTS` menunjuk ke file sertifikat yang gagal dimuat. Biasanya hanya peringatan. Kalau install tetap gagal, kosongkan sementara: `$env:NODE_EXTRA_CA_CERTS = $null` (PowerShell). |
| Skill tidak terdeteksi OpenCode | Pastikan `name: gandiwa` (huruf kecil, sama dengan nama folder) di `.opencode/skills/gandiwa/SKILL.md`. Jalankan `npx gandiwa sync` untuk menimpa dengan versi terbaru. |
| `doctor` melapor versi aturan berbeda | Jalankan `npx gandiwa sync`. |
| Folder lama `Knowledge_MD/Rules` masih ada | Namanya sekarang `global_rules`. Hapus folder lama. |

## Lisensi

`UNLICENSED`. Belum ada lisensi terbuka untuk dipakai ulang.

---

# 🇬🇧 English

Working rules for AI coding agents, installed **per project** through npm. Not global.

It ships a single router file (`Skill.md`), rules for code, design, data, caching, and stack, plus a project documentation skeleton. Once installed, every AI session reads the router first, then only the rules relevant to the task. Nothing reads the whole folder.

Built for [OpenCode](https://opencode.ai). Some other tools also read `AGENTS.md`, but this package has only been tested with OpenCode.

## Requirements

- Node.js 18 or newer
- Git (npm uses it to fetch packages from GitHub)

## Install

Run these **one at a time**, not pasted together:

```bash
npm install -D github:baihaqifaizal/Gandiwa-Development-Skills
```

Wait for it to finish without errors, then:

```bash
npx gandiwa init
npx gandiwa doctor
```

`npm install` triggers `postinstall` (`gandiwa sync`), so `Skill.md`, `global_rules/`, and the skill are placed right away. `init` completes the setup with `AGENTS.md` and all starter documents. `doctor` verifies everything is in place.

> **Order matters.** `npx gandiwa ...` only works once the package is installed in the project. If you run it first, npx looks for a package called `gandiwa` on the npm registry and fails with `E404`.

Next, ask the AI to fill in the project documents. Pick one:

- New project, no code yet: `read Knowledge_MD/prompt.md`
- Existing project: `read Knowledge_MD/prompt_ada.md`

Review the result (especially the `Aturan aktif` line and the paths under `Detail/`), then **delete the prompt file you used**.

Optional, pin to a specific version (if the tag exists):

```bash
npm install -D github:baihaqifaizal/Gandiwa-Development-Skills#v1.1.1
```

## Update

```bash
npm update gandiwa-dev-skills
npx gandiwa doctor
```

The package name is `gandiwa-dev-skills` (from `package.json`), not the repository name. If `npm update` does not pull the latest commit, rerun the `npm install -D github:...` command above. `postinstall` runs `sync` automatically, so the rules update with it. Project documents and `user_rules/` are never touched.

The installed rules version is recorded in `Knowledge_MD/global_rules/VERSI`.

## Commands

| Command              | What it does                                                          |
| -------------------- | --------------------------------------------------------------------- |
| `npx gandiwa init`   | One-time setup: skill, rules, `AGENTS.md`, and starter documents       |
| `npx gandiwa sync`   | Refresh only `Skill.md`, `global_rules/`, and `SKILL.md`               |
| `npx gandiwa doctor` | Check the installation (exits with code 1 if something is off)         |

## What gets overwritten, what does not

Always overwritten on `sync` or `npm update`:

- `Knowledge_MD/Skill.md`
- `Knowledge_MD/global_rules/`
- `.opencode/skills/gandiwa/SKILL.md`

Never overwritten, not even by `init`:

- `Knowledge_MD/Project/`
- `Knowledge_MD/Detail/`, `Log/`, `Audit/`, `Plans/`
- `Knowledge_MD/CUSTOM/` (personal notes)
- `Knowledge_MD/user_rules/`
- `AGENTS.md`, only appended to if the instruction block is missing

## Two layers of rules

| Layer           | Contents              | Written by | Lifespan                    |
| --------------- | --------------------- | ---------- | --------------------------- |
| `user_rules/`   | project-specific rules | you        | permanent, never overwritten |
| `global_rules/` | rules from the package | the package | replaced on every update    |

`user_rules/` wins over `global_rules/`. If you need rules that differ from the defaults, write them in `user_rules/`, not in `global_rules/`, which gets overwritten. See `Knowledge_MD/user_rules/_CONTOH.md` for examples.

Full precedence order (when rules conflict, the higher one wins):

1. `user_rules/*.md`
2. `global_rules/Global.md` and `Debug.md`
3. `global_rules/<domain>/_base.md` + one variant
4. `global_rules/stack/<platform>.md`

## Reading packages

The AI picks a package based on the task, so it only reads what it needs:

| Package        | When                                       | Reads                                               |
| -------------- | ------------------------------------------ | --------------------------------------------------- |
| **P0 Ask**     | does not modify files                      | `Skill.md`                                          |
| **P1 Edit**    | 1–2 files, no new structure                | + `Global.md` + one `detail_*.md`                   |
| **P2 Feature** | new files, new flow, or more than 2 files  | + `STACK.md` feature section + domain variant       |
| **P3 Audit**   | full audit or refactor                     | `Global.md` + `*_detail.md` + all `detail_*.md`                 |

## The `Aturan aktif` line

`Knowledge_MD/Project/STACK.md` has an `Aturan aktif` ("active rules") line that selects which rule variants the project uses. Example:

```text
global_rules/stack/nextjs.md, global_rules/database/supabase.md, global_rules/design/shadcn.md, caching: tidak ada
```

- A domain the project does not use is written as `<domain>: tidak ada` ("none").
- A `<...>` placeholder counts as not filled in.

## Project layout after install

```text
AGENTS.md
.opencode/skills/gandiwa/SKILL.md
.opencode/skills/gandiwa/.state.json
node_modules/gandiwa-dev-skills/
Knowledge_MD/
  Skill.md              from the package
  global_rules/         from the package
  user_rules/           yours
  Project/              project facts
  Detail/ Log/ Audit/ Plans/ CUSTOM/
```

You should commit `AGENTS.md`, `Knowledge_MD/`, and `.opencode/skills/gandiwa/` **including `.state.json`**. That file records that `init` has already run. Without it, `init` on a fresh clone copies the starter documents again (`prompt.md` and others). Do not commit `node_modules/`.

## How it works

1. `AGENTS.md` tells the AI to load the `gandiwa` skill at the start of a session.
2. The skill points to `Knowledge_MD/Skill.md`.
3. `Skill.md` decides which documents to read for that kind of task.
4. The `Aturan aktif` line in `Project/STACK.md` selects the rule variants the project uses.

Without step 1, nothing else ever gets read. That is why `AGENTS.md` must be at the project root.

## Troubleshooting

| Symptom | Cause and fix |
| ------- | ------------- |
| `npm error 404 ... registry.npmjs.org/gandiwa` | `npx gandiwa` was run before the package was installed. Run `npm install -D github:baihaqifaizal/Gandiwa-Development-Skills` first. |
| A `>>` prompt appears in PowerShell | Two commands were pasted at once. Run one line at a time. |
| `Warning: Ignoring extra certs from ...` | The `NODE_EXTRA_CA_CERTS` variable points to a certificate file that failed to load. Usually just a warning. If the install still fails, clear it temporarily: `$env:NODE_EXTRA_CA_CERTS = $null` (PowerShell). |
| OpenCode does not detect the skill | Make sure `name: gandiwa` (lowercase, same as the folder name) in `.opencode/skills/gandiwa/SKILL.md`. Run `npx gandiwa sync` to overwrite it with the latest version. |
| `doctor` reports a different rules version | Run `npx gandiwa sync`. |
| Old `Knowledge_MD/Rules` folder still exists | It is now called `global_rules`. Delete the old folder. |

## License

`UNLICENSED`. There is no open license for reuse yet.