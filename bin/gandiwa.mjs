#!/usr/bin/env node
import {
  appendFileSync,
  cpSync,
  existsSync,
  mkdirSync,
  readFileSync,
  renameSync,
  rmSync,
  writeFileSync,
} from 'node:fs'
import { dirname, join, resolve, sep } from 'node:path'
import { fileURLToPath } from 'node:url'

const PAKET = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const VERSI = JSON.parse(readFileSync(join(PAKET, 'package.json'), 'utf8')).version
const SUMBER = join(PAKET, 'Knowledge_MD')

// Selalu ditimpa. Isinya milik paket, bukan milik project.
const SELALU = [
  'Knowledge_MD/Skill.md',
  'Knowledge_MD/global_rules',
]

// Ditulis sekali saat init. Setelah itu tidak pernah disentuh, termasuk kalau user menghapusnya.
const SEKALI = [
  'Knowledge_MD/Project/README.md',
  'Knowledge_MD/Project/ABOUT.md',
  'Knowledge_MD/Project/STACK.md',
  'Knowledge_MD/Detail/folder.md',
  'Knowledge_MD/Detail/detail_TEMPLATE.md',
  'Knowledge_MD/Log/TEMPLATE.md',
  'Knowledge_MD/Audit/TEMPLATE.md',
  'Knowledge_MD/Plans/PLAN_TEMPLATE.md',
  'Knowledge_MD/CUSTOM/JANGAN_DIBACA_AI.md',
  'Knowledge_MD/user_rules/_CONTOH.md',
  'Knowledge_MD/prompt.md',
  'Knowledge_MD/prompt_ada.md',
]

const PENANDA_AGENTS = 'Knowledge_MD/Skill.md'
const STATE = '.opencode/skills/gandiwa/.state.json'

// Sumber tunggal: AGENTS.md di paket. Baris judul (#) dan baris kosong dibuang.
const AGENTS_LINES = readFileSync(join(PAKET, 'AGENTS.md'), 'utf8')
  .split('\n')
  .filter((baris) => baris.trim() && !baris.startsWith('#'))

const SKILL_MD = `---
name: gandiwa
description: Aturan kerja project ini (kode, desain, data, cache, stack) dan peta dokumen Knowledge_MD. Muat sebelum mengerjakan tugas apa pun di project ini.
---

Baca \`Knowledge_MD/Skill.md\` di root project sampai habis, lalu ikuti.

Jangan menjawab, membaca kode, atau menulis apa pun sebelum file itu selesai dibaca.
Kalau file itu tidak ada, berhenti dan beri tahu user.
`

// Cari root project dari lokasi pemanggilan, bukan dari lokasi paket.
// Saat postinstall, cwd ada di dalam node_modules, jadi perlu naik satu-satu.
function akarProyek() {
  const kandidat = [process.env.INIT_CWD, process.cwd()]
    .filter(Boolean)
    .map((d) => resolve(d))
    .filter((d) => d !== PAKET && !d.startsWith(PAKET + sep))

  for (const mulai of kandidat) {
    let d = mulai
    for (let i = 0; i < 12; i++) {
      if (d !== PAKET && !d.includes(`${sep}node_modules${sep}`) && existsSync(join(d, 'package.json'))) {
        return d
      }
      const naik = dirname(d)
      if (naik === d) break
      d = naik
    }
  }
  return resolve(process.cwd())
}

function salinSekali(akar, relatif, laporan) {
  const tujuan = join(akar, relatif)
  if (existsSync(tujuan)) {
    laporan.dilewati++
    return
  }
  mkdirSync(dirname(tujuan), { recursive: true })
  cpSync(join(SUMBER, relatif.replace('Knowledge_MD/', '')), tujuan)
  laporan.ditulis++
}

function salinPaksa(akar, relatif, laporan) {
  const sumber = join(SUMBER, relatif.replace('Knowledge_MD/', ''))
  const tujuan = join(akar, relatif)
  const sementara = tujuan + '.baru'
  mkdirSync(dirname(tujuan), { recursive: true })
  // Salin ke tempat sementara dulu. Kalau gagal di tengah, aturan lama tetap utuh.
  rmSync(sementara, { recursive: true, force: true })
  cpSync(sumber, sementara, { recursive: true })
  rmSync(tujuan, { recursive: true, force: true })
  renameSync(sementara, tujuan)
  laporan.ditulis++
}

function tulisSkill(akar, laporan) {
  const tujuan = join(akar, '.opencode/skills/gandiwa/SKILL.md')
  mkdirSync(dirname(tujuan), { recursive: true })
  writeFileSync(tujuan, SKILL_MD)
  laporan.ditulis++
}

function tulisAgents(akar, laporan) {
  const tujuan = join(akar, 'AGENTS.md')
  if (!existsSync(tujuan)) {
    writeFileSync(tujuan, '# Instruksi project\n\n' + AGENTS_LINES.join('\n') + '\n')
    laporan.ditulis++
    return
  }
  const isi = readFileSync(tujuan, 'utf8')
  if (isi.includes(PENANDA_AGENTS)) {
    laporan.dilewati++
    return
  }
  appendFileSync(tujuan, '\n' + AGENTS_LINES.join('\n') + '\n')
  laporan.ditulis++
}

function siapkanUserRules(akar) {
  mkdirSync(join(akar, 'Knowledge_MD/user_rules'), { recursive: true })
}

function sync(akar, mode) {
  const laporan = { ditulis: 0, dilewati: 0 }

  for (const relatif of SELALU) salinPaksa(akar, relatif, laporan)
  writeFileSync(join(akar, 'Knowledge_MD/global_rules/VERSI'), VERSI + '\n')
  tulisSkill(akar, laporan)
  siapkanUserRules(akar)

  if (mode === 'init') {
    // init hanya mengisi sekali. Kalau sudah pernah, perilakunya sama dengan sync,
    // supaya file yang sengaja dihapus user (prompt.md, _CONTOH.md) tidak hidup lagi.
    const sudah = existsSync(join(akar, STATE))
    if (!sudah) {
      for (const relatif of SEKALI) salinSekali(akar, relatif, laporan)
      tulisAgents(akar, laporan)
      mkdirSync(dirname(join(akar, STATE)), { recursive: true })
      writeFileSync(join(akar, STATE), JSON.stringify({ versi: VERSI, dipasang: new Date().toISOString() }, null, 2) + '\n')
    } else {
      laporan.sekali = true
    }
  }

  return laporan
}

function doctor(akar) {
  const cek = []
  const ada = (p) => existsSync(join(akar, p))

  cek.push(['AGENTS.md memuat instruksi', ada('AGENTS.md') && readFileSync(join(akar, 'AGENTS.md'), 'utf8').includes(PENANDA_AGENTS)])
  cek.push(['Knowledge_MD/Skill.md', ada('Knowledge_MD/Skill.md')])
  cek.push(['Skill .opencode/skills/gandiwa/SKILL.md', ada('.opencode/skills/gandiwa/SKILL.md')])
  cek.push(['Folder user_rules', ada('Knowledge_MD/user_rules')])
  cek.push([`${STATE} ada (commit berkas ini; kalau hilang, init menyalin ulang dokumen awal)`, ada(STATE)])

  const versiTerpasang = ada('Knowledge_MD/global_rules/VERSI')
    ? readFileSync(join(akar, 'Knowledge_MD/global_rules/VERSI'), 'utf8').trim()
    : null
  cek.push([`global_rules versi ${VERSI}${versiTerpasang && versiTerpasang !== VERSI ? ` (terpasang ${versiTerpasang}, jalankan npx gandiwa sync)` : ''}`, versiTerpasang === VERSI])

  let gagal = 0
  for (const [nama, ok] of cek) {
    if (!ok) gagal++
    console.log(`${ok ? '[ok]' : '[--]'}  ${nama}`)
  }

  if (ada('Knowledge_MD/Rules')) {
    console.log('[--]  Folder lama Knowledge_MD/Rules masih ada. Sekarang namanya global_rules. Hapus yang lama.')
    gagal++
  }

  return gagal === 0 ? 0 : 1
}

function bantuan() {
  console.log(`gandiwa ${VERSI}

Pemakaian:
  npx gandiwa init     pasang sekali: skill, aturan, dan semua dokumen awal
  npx gandiwa sync     perbarui Skill.md dan global_rules saja
  npx gandiwa doctor   periksa pemasangan

Yang selalu ditimpa: Knowledge_MD/Skill.md, Knowledge_MD/global_rules/,
dan .opencode/skills/gandiwa/SKILL.md.
Yang tidak pernah ditimpa: semua dokumen project dan Knowledge_MD/user_rules/.

Catatan: commit ${STATE} ke git. Berkas itu penanda init sudah pernah jalan;
tanpanya, init di clone baru menyalin ulang dokumen awal (prompt.md dan lainnya).`)
}

const argumen = process.argv.slice(2)
const perintah = argumen.find((a) => !a.startsWith('-')) || 'help'
const sunyi = argumen.includes('--quiet')
const akar = akarProyek()

if (resolve(akar) === PAKET) {
  if (!sunyi) console.log('Dilewati: dijalankan di dalam paketnya sendiri.')
  process.exit(0)
}

if (perintah === 'init' || perintah === 'sync') {
  const laporan = sync(akar, perintah)
  if (!sunyi) {
    console.log(`gandiwa ${VERSI}: ${perintah} di ${akar}`)
    console.log(`Ditulis: ${laporan.ditulis} file. Dilewati: ${laporan.dilewati} file yang sudah ada.`)
    if (perintah === 'init' && laporan.sekali) console.log('Sudah pernah dipasang. Yang diperbarui hanya aturan. Dokumen lama tidak disentuh.')
    if (perintah === 'init' && !laporan.sekali) console.log('Baca Knowledge_MD/prompt.md kalau project baru, atau prompt_ada.md kalau sudah ada kodenya.')
  }
  process.exit(0)
}

if (perintah === 'doctor') {
  process.exit(doctor(akar))
}

bantuan()
