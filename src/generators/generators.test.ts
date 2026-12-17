import { describe, expect, it } from 'vitest'
import { GENERATED_TOPICS, generate, type GeneratedTopic } from './index'
import { CLAUSES, NONE, TERMS } from './silogisme'
import { figureKey } from '../lib/figure'
import { ALL_TRICK_IDS } from '../content/trickIds'
import type { Question } from '../lib/types'

const SEEDS: Record<GeneratedTopic, number> = {
  silogisme: 1500,
  analitis: 300,
  berhitung: 1500,
  deret: 1500,
  'perbandingan-kuantitatif': 1500,
  'soal-cerita': 1500,
  'figural-analogi': 600,
  'figural-ketidaksamaan': 600,
  'figural-serial': 600,
}

const cache = new Map<string, Question[]>()
function questions(topic: GeneratedTopic): Question[] {
  if (!cache.has(topic)) cache.set(topic, Array.from({ length: SEEDS[topic] }, (_, i) => generate(topic, i + 1)))
  return cache.get(topic)!
}

/** Parses an Indonesian-formatted number ("1.234,5", "Rp288.000", "47,5%"). */
function num(s: string): number {
  const m = s.replace(/Rp/g, '').match(/-?[\d.]+(,\d+)?/)
  if (!m) return NaN
  return Number(m[0].replace(/\./g, '').replace(',', '.'))
}

describe('generator: aturan umum', () => {
  for (const topic of GENERATED_TOPICS) {
    it(`${topic}: struktur, determinisme, kunci, dan langkah`, () => {
      const qs = questions(topic)
      for (const q of qs) {
        const where = `${topic}#${q.seed}`
        expect(q.options, where).toHaveLength(5)
        expect(q.answer! >= 0 && q.answer! <= 4, where).toBe(true)
        if (q.optionFigures) {
          expect(q.optionFigures, where).toHaveLength(5)
          expect(new Set(q.optionFigures.map(figureKey)).size, `${where}: gambar opsi kembar`).toBe(5)
        } else {
          expect(new Set(q.options.map((o) => o.trim().toLowerCase())).size, `${where}: opsi kembar ${q.options.join(' | ')}`).toBe(5)
          q.options.forEach((o) => expect(o.trim().length, where).toBeGreaterThan(0))
        }
        const steps = q.steps!
        expect(steps.length, where).toBeGreaterThanOrEqual(2)
        expect(steps[steps.length - 1].answer, `${where}: langkah terakhir harus membuka jawaban`).toBe(q.answer)
        steps.forEach((s) => {
          expect(s.text.length, where).toBeGreaterThan(5)
          expect(s.text, `${where}: teks rusak`).not.toMatch(/undefined|NaN|\[object/)
          s.eliminate?.forEach((i) => expect(i, `${where}: jawaban dicoret`).not.toBe(q.answer))
          if (s.trickId) expect(ALL_TRICK_IDS.has(s.trickId), `${where}: trik ${s.trickId}`).toBe(true)
        })
        expect(q.stem, where).not.toMatch(/undefined|NaN/)
        q.options.forEach((o) => expect(o, where).not.toMatch(/undefined|NaN/))
        q.trickIds.forEach((t) => expect(ALL_TRICK_IDS.has(t), `${where}: trik ${t}`).toBe(true))
      }
      // Deterministic for the same seed.
      expect(generate(topic, 7)).toEqual(generate(topic, 7))
      // Answer letters are spread out.
      const counts = [0, 1, 2, 3, 4].map((i) => qs.filter((q) => q.answer === i).length)
      if (topic !== 'perbandingan-kuantitatif') counts.forEach((c) => expect(c / qs.length, `${topic}: sebaran kunci ${counts}`).toBeGreaterThan(0.1))
    })
  }
})

// ---------------------------------------------------------------- deret

/** Every "next value" predicted by the known pattern families that fit `t` exactly. */
function predictions(t: number[]): Set<number> {
  const out = new Set<number>()
  const d = t.slice(1).map((x, i) => x - t[i])
  if (d.every((x) => x === d[0])) out.add(t[t.length - 1] + d[0])
  const dd = d.slice(1).map((x, i) => x - d[i])
  if (dd.length >= 2 && dd.every((x) => x === dd[0])) out.add(t[t.length - 1] + d[d.length - 1] + dd[0])
  if (t[1] !== t[0]) {
    const m = (t[2] - t[1]) / (t[1] - t[0])
    const c = t[1] - m * t[0]
    if (Number.isInteger(m) && t.every((x, i) => i === 0 || x === m * t[i - 1] + c)) out.add(m * t[t.length - 1] + c)
  }
  if (t.length >= 5 && t.slice(2).every((x, i) => x === t[i] + t[i + 1])) out.add(t[t.length - 1] + t[t.length - 2])
  for (const k of [2, 3])
    for (let n0 = 0; n0 <= 20; n0++) {
      const c = t[0] - n0 ** k
      if (t.every((x, i) => x === (n0 + i) ** k + c)) out.add((n0 + t.length) ** k + c)
    }
  // Interleaved: the next term continues the subsequence it belongs to.
  if (t.length >= 6) {
    const sub = t.filter((_, i) => i % 2 === t.length % 2)
    const sd = sub.slice(1).map((x, i) => x - sub[i])
    if (sd.every((x) => x === sd[0])) out.add(sub[sub.length - 1] + sd[0])
    if (sub.every((x, i) => i === 0 || x === sub[i - 1] * 2)) out.add(sub[sub.length - 1] * 2)
  }
  return out
}

describe('generator deret: jawaban diverifikasi ulang', () => {
  it('kunci sesuai pola dan tidak ada pengecoh yang juga sesuai', () => {
    for (const q of questions('deret')) {
      const where = `deret#${q.seed}: ${q.stem.replace(/\n/g, ' ')} | ${q.options.join(' / ')}`
      const letters = /^[A-Z]$/.test(q.options[0])
      const val = (s: string) => (letters ? s.charCodeAt(0) - 64 : num(s))
      const line = q.stem.split('\n').pop()!.replace(/,\s*\.\.\.$/, '')
      if (q.stem.includes('?')) {
        const raw = q.stem.match(/deret (.+) adalah/)![1].split(', ')
        const fits = q.options.map((o) => {
          const seq = raw.map((r) => (r === '?' ? val(o) : num(r)))
          return [...predictions(seq.slice(0, -1))].includes(seq[seq.length - 1])
        })
        expect(fits.filter(Boolean).length, where).toBe(1)
        expect(fits[q.answer!], where).toBe(true)
        continue
      }
      const seq = line.split(', ').map((x) => (letters ? x.trim().charCodeAt(0) - 64 : num(x)))
      const preds = predictions(seq)
      expect(preds.has(val(q.options[q.answer!])), where).toBe(true)
      q.options.forEach((o, i) => i !== q.answer && expect(preds.has(val(o)), `${where} — pengecoh ${o} juga cocok`).toBe(false))
    }
  })
})

// ---------------------------------------------------------------- berhitung

function evalExpr(expr: string): number {
  const js = expr
    .replace(/(\d)\.(?=\d{3}(\D|$))/g, '$1')
    .replace(/(\d),(\d)/g, '$1.$2')
    .replace(/33⅓%/g, '(1/3)')
    .replace(/66⅔%/g, '(2/3)')
    .replace(/16⅔%/g, '(1/6)')
    .replace(/83⅓%/g, '(5/6)')
    .replace(/([\d.]+)%/g, '($1/100)')
    .replace(/([\d.]+)²/g, '($1**2)')
    .replace(/×/g, '*')
    .replace(/−/g, '-')
    .replace(/:/g, '/')
  return Function(`"use strict"; return (${js})`)() as number
}

describe('generator berhitung: jawaban dihitung ulang', () => {
  it('nilai opsi kunci = hasil ekspresi', () => {
    for (const q of questions('berhitung')) {
      const expr = q.stem.match(/^Hasil dari (.+) adalah/)![1]
      const expected = evalExpr(expr)
      const where = `berhitung#${q.seed}: ${expr}`
      expect(num(q.options[q.answer!]), where).toBeCloseTo(expected, 6)
      q.options.forEach((o, i) => i !== q.answer && expect(Math.abs(num(o) - expected) > 1e-9, `${where} pengecoh ${o}`).toBe(true))
    }
  })
})

// ---------------------------------------------------------------- perbandingan kuantitatif

describe('generator perbandingan kuantitatif', () => {
  it('relasi benar untuk soal numerik; "tidak dapat ditentukan" hanya untuk soal bervariabel', () => {
    for (const q of questions('perbandingan-kuantitatif')) {
      const where = `pk#${q.seed}: ${q.stem}`
      const key = q.options[q.answer!]
      const m = q.stem.match(/^Jika x = ([^,]+?) dan y = (.+?), maka/)
      const numeric = m && !/x²|keliling|<|x \+/.test(q.stem) && /^[\d.,%/× ]+$/.test(m[1].replace(/dari/g, '×')) && /^[\d.,%/× ]+$/.test(m[2].replace(/dari/g, '×'))
      if (numeric) {
        const x = evalExpr(m![1].replace(/ dari /g, ' × '))
        const y = evalExpr(m![2].replace(/ dari /g, ' × '))
        const rel = Math.abs(x - y) < 1e-9 ? 'x = y' : x > y ? 'x > y' : 'x < y'
        expect(key, where).toBe(rel)
      }
      if (key.startsWith('Hubungan')) expect(q.stem, where).toMatch(/x²|< x <|bilangan bulat/)
    }
  })
})

// ---------------------------------------------------------------- silogisme

type Stmt =
  | { k: 'all' | 'some' | 'none' | 'someNot'; x: number; y: number }
  | { k: 'if' | 'or' | 'and'; a: Lit; b: Lit }
  | { k: 'fact'; a: Lit }
  | { k: 'none-conclusion' }
type Lit = { v: number; neg: boolean }

function parseSilogisme(text: string, terms: string[], clauses: [string, string][]): Stmt {
  const s = text.trim()
  if (s === NONE) return { k: 'none-conclusion' }
  const term = (t: string) => {
    const i = terms.indexOf(t)
    if (i < 0) throw new Error(`istilah tidak dikenal: ${t}`)
    return i
  }
  const lit = (t: string): Lit => {
    const low = t.charAt(0).toLowerCase() + t.slice(1)
    for (let v = 0; v < clauses.length; v++) {
      if (clauses[v][0] === t || clauses[v][0] === low) return { v, neg: false }
      if (clauses[v][1] === t || clauses[v][1] === low) return { v, neg: true }
    }
    throw new Error(`klausa tidak dikenal: ${t}`)
  }
  let m: RegExpMatchArray | null
  if ((m = s.match(/^Semua (.+) adalah (.+)\.$/))) return { k: 'all', x: term(m[1]), y: term(m[2]) }
  if ((m = s.match(/^Sebagian (.+) adalah (.+)\.$/))) return { k: 'some', x: term(m[1]), y: term(m[2]) }
  if ((m = s.match(/^Tidak ada (.+) yang merupakan (.+)\.$/))) return { k: 'none', x: term(m[1]), y: term(m[2]) }
  if ((m = s.match(/^Sebagian (.+) bukan (.+)\.$/))) return { k: 'someNot', x: term(m[1]), y: term(m[2]) }
  if ((m = s.match(/^Jika (.+), maka (.+)\.$/))) return { k: 'if', a: lit(m[1]), b: lit(m[2]) }
  if ((m = s.match(/^(.+) atau (.+)\.$/))) return { k: 'or', a: lit(m[1]), b: lit(m[2]) }
  if ((m = s.match(/^(.+) dan (.+)\.$/))) return { k: 'and', a: lit(m[1]), b: lit(m[2]) }
  if ((m = s.match(/^(.+)\.$/))) return { k: 'fact', a: lit(m[1]) }
  throw new Error(`kalimat tidak dikenal: ${s}`)
}

/** Categorical models: which of the 8 Venn regions (bit i = in term i) are inhabited; every term non-empty. */
const CAT_MODELS = Array.from({ length: 256 }, (_, m) => m).filter((m) =>
  [0, 1, 2].every((t) => [0, 1, 2, 3, 4, 5, 6, 7].some((r) => m & (1 << r) && r & (1 << t))),
)

function truthCat(st: Stmt, model: number): boolean {
  if (!('x' in st)) throw new Error('bukan kategoris')
  const regions = [0, 1, 2, 3, 4, 5, 6, 7].filter((r) => model & (1 << r))
  const inX = (r: number) => !!(r & (1 << st.x))
  const inY = (r: number) => !!(r & (1 << st.y))
  switch (st.k) {
    case 'all':
      return regions.every((r) => !inX(r) || inY(r))
    case 'some':
      return regions.some((r) => inX(r) && inY(r))
    case 'none':
      return regions.every((r) => !(inX(r) && inY(r)))
    default:
      return regions.some((r) => inX(r) && !inY(r))
  }
}

function truthProp(st: Stmt, a: number): boolean {
  const L = (l: Lit) => !!(a & (1 << l.v)) !== l.neg
  switch (st.k) {
    case 'if':
      return !L(st.a) || L(st.b)
    case 'or':
      return L(st.a) || L(st.b)
    case 'and':
      return L(st.a) && L(st.b)
    case 'fact':
      return L(st.a)
    default:
      throw new Error('bukan proposisi')
  }
}

describe('generator silogisme: diverifikasi dengan model checking', () => {
  it('kunci pasti benar, pengecoh tidak pasti benar', () => {
    for (const q of questions('silogisme')) {
      const [p1, p2] = q.stem.split('\n').slice(0, 2).map((l) => l.replace(/^Premis \d: /, ''))
      const isCat = /^(Semua|Sebagian|Tidak ada)/.test(p1)
      const terms = isCat ? TERMS.find((t) => t.some((x) => p1.includes(x)) && t.every((x) => (p1 + p2).includes(x) || q.options.join(' ').includes(x)))! : []
      const clauses = isCat ? [] : CLAUSES.find((c) => c.some(([pos]) => p1.toLowerCase().includes(pos.toLowerCase())))!
      const models = isCat ? CAT_MODELS : [0, 1, 2, 3, 4, 5, 6, 7]
      const truth = (st: Stmt, m: number) => (isCat ? truthCat(st, m) : truthProp(st, m))
      const prem = [p1, p2].map((p) => parseSilogisme(p, terms, clauses))
      const valid = models.filter((m) => prem.every((p) => truth(p, m)))
      expect(valid.length, `silogisme#${q.seed}: premis kontradiktif`).toBeGreaterThan(0)
      const entailed = q.options.map((o) => {
        const st = parseSilogisme(o, terms, clauses)
        if (st.k === 'none-conclusion') return null
        return valid.every((m) => truth(st, m))
      })
      const anyEntailed = entailed.some((e) => e === true)
      q.options.forEach((o, i) => {
        const where = `silogisme#${q.seed}: ${q.stem.replace(/\n/g, ' / ')} → opsi ${'ABCDE'[i]} "${o}"`
        if (i === q.answer) {
          if (entailed[i] === null) expect(anyEntailed, `${where}: ada opsi lain yang pasti benar`).toBe(false)
          else expect(entailed[i], `${where}: kunci tidak pasti benar`).toBe(true)
        } else if (entailed[i] !== null) {
          expect(entailed[i], `${where}: pengecoh ternyata pasti benar`).toBe(false)
        }
      })
    }
  })
})

// ---------------------------------------------------------------- analitis

describe('generator analitis: solusi dicari ulang dari teks', () => {
  it('jawaban unik dan sesuai kunci', () => {
    const perms: number[][] = []
    const rec = (cur: number[]) => {
      if (cur.length === 5) return void perms.push(cur.slice())
      for (let i = 0; i < 5; i++) if (!cur.includes(i)) rec([...cur, i])
    }
    rec([])
    for (const q of questions('analitis')) {
      const names = q.options
      const idx = (n: string) => {
        const i = names.indexOf(n)
        if (i < 0) throw new Error(`nama ${n}`)
        return i
      }
      const lines = q.stem.split('\n').filter((l) => /^\(\d\)/.test(l)).map((l) => l.replace(/^\(\d\) /, ''))
      const preds = lines.map((s): ((p: number[]) => boolean) => {
        let m: RegExpMatchArray | null
        if ((m = s.match(/^(\w+) duduk di kursi nomor (\d)\.$/))) { const i = idx(m[1]), k = +m[2] - 1; return (p) => p[i] === k }
        if ((m = s.match(/^(\w+) duduk di salah satu ujung\.$/))) { const i = idx(m[1]); return (p) => p[i] === 0 || p[i] === 4 }
        if ((m = s.match(/^(\w+) tidak duduk di ujung\.$/))) { const i = idx(m[1]); return (p) => p[i] !== 0 && p[i] !== 4 }
        if ((m = s.match(/^(\w+) duduk di kursi bernomor (genap|ganjil)\.$/))) { const i = idx(m[1]), even = m[2] === 'genap'; return (p) => ((p[i] + 1) % 2 === 0) === even }
        if ((m = s.match(/^(\w+) duduk tepat di sebelah kanan (\w+)\.$/))) { const i = idx(m[1]), j = idx(m[2]); return (p) => p[i] === p[j] + 1 }
        if ((m = s.match(/^(\w+) duduk bersebelahan dengan (\w+)\.$/))) { const i = idx(m[1]), j = idx(m[2]); return (p) => Math.abs(p[i] - p[j]) === 1 }
        if ((m = s.match(/^(\w+) tidak duduk bersebelahan dengan (\w+)\.$/))) { const i = idx(m[1]), j = idx(m[2]); return (p) => Math.abs(p[i] - p[j]) > 1 }
        if ((m = s.match(/^(\w+) duduk di sebelah kiri (\w+), tetapi tidak bersebelahan\.$/))) { const i = idx(m[1]), j = idx(m[2]); return (p) => p[i] < p[j] && p[j] - p[i] > 1 }
        if ((m = s.match(/^Nilai (\w+) paling tinggi\.$/))) { const i = idx(m[1]); return (p) => p[i] === 0 }
        if ((m = s.match(/^Nilai (\w+) paling rendah\.$/))) { const i = idx(m[1]); return (p) => p[i] === 4 }
        if ((m = s.match(/^Nilai (\w+) lebih tinggi daripada nilai (\w+)\.$/))) { const i = idx(m[1]), j = idx(m[2]); return (p) => p[i] < p[j] }
        if ((m = s.match(/^Nilai (\w+) tepat satu peringkat di bawah (\w+)\.$/))) { const j = idx(m[1]), i = idx(m[2]); return (p) => p[j] === p[i] + 1 }
        if ((m = s.match(/^(\w+) bukan peringkat pertama dan bukan peringkat terakhir\.$/))) { const i = idx(m[1]); return (p) => p[i] !== 0 && p[i] !== 4 }
        throw new Error(`syarat tidak dikenal: ${s}`)
      })
      const asked = Number(q.stem.match(/(?:kursi nomor|peringkat) (\d) (?:adalah|\()/)![1]) - 1
      const sols = perms.filter((p) => preds.every((f) => f(p)))
      const who = new Set(sols.map((p) => p.indexOf(asked)))
      expect(who.size, `analitis#${q.seed}: jawaban tidak unik`).toBe(1)
      expect([...who][0], `analitis#${q.seed}: kunci salah`).toBe(q.answer)
    }
  })
})

// ---------------------------------------------------------------- figural

describe('generator figural', () => {
  it('struktur gambar soal sesuai jenisnya', () => {
    for (const q of questions('figural-serial')) {
      expect(q.stemFigures).toHaveLength(5)
      expect(q.stemFigures![4]).toBeNull()
      expect(q.figureLayout).toBe('series')
    }
    for (const q of questions('figural-analogi')) {
      expect(q.stemFigures).toHaveLength(4)
      expect(q.stemFigures![3]).toBeNull()
      expect(q.figureLayout).toBe('analogy')
    }
    for (const q of questions('figural-ketidaksamaan')) expect(q.stemFigures).toBeUndefined()
  })
})
