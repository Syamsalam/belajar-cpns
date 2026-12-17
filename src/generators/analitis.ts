import type { Rng } from '../lib/rng'
import { letter } from '../lib/format'
import type { Question, Step } from '../lib/types'
import { makeQuestion } from './util'

const PEOPLE = ['Ani', 'Bima', 'Citra', 'Dodi', 'Eka', 'Fani', 'Gilang', 'Hesti', 'Irfan', 'Juli']

/** pos[i] = position (0-based) of person i. */
type Perm = number[]

interface Constraint {
  text: string
  test: (pos: Perm) => boolean
  /** Set when the constraint fixes one person's position outright. */
  fixes?: { person: number; pos: number }
}

function permutations(n: number): Perm[] {
  const out: Perm[] = []
  const rec = (cur: number[], used: boolean[]) => {
    if (cur.length === n) return out.push(cur.slice())
    for (let i = 0; i < n; i++) {
      if (used[i]) continue
      used[i] = true
      cur.push(i)
      rec(cur, used)
      cur.pop()
      used[i] = false
    }
    return 0
  }
  rec([], Array(n).fill(false))
  // rec builds "seat order" arrays (seat → person); convert to person → seat.
  return out.map((order) => {
    const pos = Array(n).fill(0)
    order.forEach((person, seat) => (pos[person] = seat))
    return pos
  })
}

const ALL5 = permutations(5)

interface Theme {
  intro: (names: string[]) => string
  seat: (s: number) => string
  /** Candidate constraints true for the hidden arrangement. */
  candidates: (names: string[], target: Perm) => Constraint[]
  question: (s: number) => string
  arrangement: (names: string[], target: Perm) => string
}

const seating: Theme = {
  intro: (names) => `Lima peserta rapat, yaitu ${names.slice(0, 4).join(', ')}, dan ${names[4]}, duduk berjajar pada kursi bernomor 1 sampai 5 dari kiri ke kanan.`,
  seat: (s) => `kursi nomor ${s + 1}`,
  question: (s) => `Peserta yang duduk di kursi nomor ${s + 1} adalah ...`,
  arrangement: (names, t) =>
    [0, 1, 2, 3, 4].map((seat) => `${seat + 1}: ${names[t.indexOf(seat)]}`).join(' | '),
  candidates: (names, t) => {
    const out: Constraint[] = []
    for (let i = 0; i < 5; i++) {
      out.push({ text: `${names[i]} duduk di kursi nomor ${t[i] + 1}.`, test: (p) => p[i] === t[i], fixes: { person: i, pos: t[i] } })
      if (t[i] === 0 || t[i] === 4) out.push({ text: `${names[i]} duduk di salah satu ujung.`, test: (p) => p[i] === 0 || p[i] === 4 })
      else out.push({ text: `${names[i]} tidak duduk di ujung.`, test: (p) => p[i] !== 0 && p[i] !== 4 })
      out.push(
        t[i] % 2 === 1
          ? { text: `${names[i]} duduk di kursi bernomor genap.`, test: (p) => p[i] % 2 === 1 }
          : { text: `${names[i]} duduk di kursi bernomor ganjil.`, test: (p) => p[i] % 2 === 0 },
      )
      for (let j = 0; j < 5; j++) {
        if (i === j) continue
        if (t[i] === t[j] + 1) out.push({ text: `${names[i]} duduk tepat di sebelah kanan ${names[j]}.`, test: (p) => p[i] === p[j] + 1 })
        if (i < j && Math.abs(t[i] - t[j]) === 1) out.push({ text: `${names[i]} duduk bersebelahan dengan ${names[j]}.`, test: (p) => Math.abs(p[i] - p[j]) === 1 })
        if (i < j && Math.abs(t[i] - t[j]) > 1) out.push({ text: `${names[i]} tidak duduk bersebelahan dengan ${names[j]}.`, test: (p) => Math.abs(p[i] - p[j]) > 1 })
        if (t[i] < t[j] && t[j] - t[i] > 1) out.push({ text: `${names[i]} duduk di sebelah kiri ${names[j]}, tetapi tidak bersebelahan.`, test: (p) => p[i] < p[j] && p[j] - p[i] > 1 })
      }
    }
    return out
  },
}

const ranking: Theme = {
  intro: (names) => `Lima pegawai, yaitu ${names.slice(0, 4).join(', ')}, dan ${names[4]}, mengikuti uji kompetensi. Tidak ada dua orang yang nilainya sama.`,
  seat: (s) => `peringkat ${s + 1}`,
  question: (s) => `Pegawai yang menempati peringkat ${s + 1} (nilai tertinggi = peringkat 1) adalah ...`,
  arrangement: (names, t) => [0, 1, 2, 3, 4].map((r) => `${r + 1}: ${names[t.indexOf(r)]}`).join(' | '),
  candidates: (names, t) => {
    const out: Constraint[] = []
    for (let i = 0; i < 5; i++) {
      if (t[i] === 0) out.push({ text: `Nilai ${names[i]} paling tinggi.`, test: (p) => p[i] === 0, fixes: { person: i, pos: 0 } })
      if (t[i] === 4) out.push({ text: `Nilai ${names[i]} paling rendah.`, test: (p) => p[i] === 4, fixes: { person: i, pos: 4 } })
      for (let j = 0; j < 5; j++) {
        if (i === j) continue
        if (t[i] < t[j]) out.push({ text: `Nilai ${names[i]} lebih tinggi daripada nilai ${names[j]}.`, test: (p) => p[i] < p[j] })
        if (t[j] === t[i] + 1) out.push({ text: `Nilai ${names[j]} tepat satu peringkat di bawah ${names[i]}.`, test: (p) => p[j] === p[i] + 1 })
      }
      if (t[i] !== 0 && t[i] !== 4) out.push({ text: `${names[i]} bukan peringkat pertama dan bukan peringkat terakhir.`, test: (p) => p[i] !== 0 && p[i] !== 4 })
    }
    return out
  },
}

export function generateAnalitis(rng: Rng, seed: number): Question {
  const theme = rng.bool(0.6) ? seating : ranking
  for (let attempt = 0; attempt < 200; attempt++) {
    const names = rng.shuffle(PEOPLE).slice(0, 5)
    const target = rng.pick(ALL5)
    const asked = rng.int(0, 4)
    // Never give away the asked position directly.
    const pool = rng.shuffle(theme.candidates(names, target).filter((c) => !(c.fixes && c.fixes.pos === asked)))
    const chosen: Constraint[] = []
    let sols = ALL5
    for (const c of pool) {
      const next = sols.filter(c.test)
      if (next.length === sols.length) continue
      chosen.push(c)
      sols = next
      if (new Set(sols.map((p) => p.indexOf(asked))).size === 1) break
      if (chosen.length >= 6) break
    }
    const answers = new Set(sols.map((p) => p.indexOf(asked)))
    if (answers.size !== 1 || chosen.length < 3 || chosen.length > 5) continue
    const person = target.indexOf(asked)
    const definite = chosen.filter((c) => c.fixes)
    const ordered = [...definite, ...chosen.filter((c) => !c.fixes)]
    const steps: Step[] = [
      {
        text: definite.length
          ? `Mulai dari syarat yang paling pasti: ${definite.map((c) => c.text.replace(/\.$/, '')).join('; ')}.`
          : `Tidak ada syarat yang langsung mengunci posisi, jadi mulai dari syarat yang paling membatasi: ${ordered[0].text.replace(/\.$/, '')}.`,
        trickId: 'analitis:syarat-pasti',
      },
      {
        text: `Gambar 5 kotak (${theme.seat(0)} sampai ${theme.seat(4)}) lalu isi dengan syarat lainnya. ${sols.length === 1 ? 'Hanya satu susunan yang memenuhi semua syarat' : `Ada ${sols.length} susunan yang memenuhi, tetapi posisi yang ditanya selalu sama, misalnya`}: ${theme.arrangement(names, sols[0])}.`,
        trickId: 'analitis:gambar-kotak',
      },
      { text: `Yang menempati ${theme.seat(asked)} adalah ${names[person]}. Jawabannya ${letter(person)}.`, answer: person },
    ]
    return makeQuestion({
      topic: 'analitis',
      seed,
      stem: `${theme.intro(names)}\n${ordered.map((c, k) => `(${k + 1}) ${c.text}`).join('\n')}\n${theme.question(asked)}`,
      options: names,
      answer: person,
      steps,
      trickIds: ['analitis:syarat-pasti', 'analitis:gambar-kotak'],
    })
  }
  throw new Error('analitis: gagal membuat soal unik')
}
