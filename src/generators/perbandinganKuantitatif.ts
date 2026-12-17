import type { Rng } from '../lib/rng'
import { fmt, letter } from '../lib/format'
import type { Question, Step } from '../lib/types'
import { fixedOptions, makeQuestion } from './util'

type Rel = 'gt' | 'lt' | 'eq' | 'unknown'

const REL_TEXT: Record<Rel, string> = {
  gt: 'x > y',
  lt: 'x < y',
  eq: 'x = y',
  unknown: 'Hubungan x dan y tidak dapat ditentukan',
}

function options(rng: Rng, x: number | null, y: number | null): string[] {
  // A relation that is false for this item, used as the fourth (decoy) option.
  const decoys = ['x = 2y', '2x = y', 'x = y + 1', 'x + y = 0']
  const ok = (d: string) => {
    if (x === null || y === null) return d !== 'x + y = 0'
    if (d === 'x = 2y') return x !== 2 * y
    if (d === '2x = y') return 2 * x !== y
    if (d === 'x = y + 1') return x !== y + 1
    return x + y !== 0
  }
  const decoy = rng.shuffle(decoys).find(ok) ?? 'x = 3y'
  return [REL_TEXT.gt, REL_TEXT.lt, REL_TEXT.eq, decoy, REL_TEXT.unknown]
}

function relOf(x: number, y: number): Rel {
  return Math.abs(x - y) < 1e-9 ? 'eq' : x > y ? 'gt' : 'lt'
}

function finish(rng: Rng, seed: number, stem: string, rel: Rel, x: number | null, y: number | null, steps: Step[], trickIds: string[]): Question {
  const placed = fixedOptions(options(rng, x, y), REL_TEXT[rel])
  const all = [...steps, { text: `Jadi, jawabannya ${letter(placed.answer)} (${REL_TEXT[rel]}).`, answer: placed.answer }]
  return makeQuestion({ topic: 'perbandingan-kuantitatif', seed, stem, ...placed, steps: all, trickIds })
}

const ask = (xDef: string, yDef: string) => `Jika ${xDef} dan ${yDef}, maka hubungan x dan y yang tepat adalah ...`

function numerik(rng: Rng, seed: number): Question {
  const p = rng.pick([20, 25, 40, 60, 75, 12.5, 37.5])
  const a = rng.int(4, 40) * 8
  const x = (p / 100) * a
  const fr = rng.pick([
    [1, 4],
    [3, 4],
    [2, 5],
    [3, 8],
    [5, 8],
    [2, 3],
  ])
  let b = fr[1] * rng.int(4, 40)
  if (rng.bool(0.25)) b = Math.round((x * fr[1]) / fr[0]) // occasionally make them equal
  const y = (fr[0] / fr[1]) * b
  if (!Number.isInteger(y)) return numerik(rng, seed)
  const rel = relOf(x, y)
  return finish(
    rng,
    seed,
    ask(`x = ${fmt(p)}% × ${fmt(a)}`, `y = ${fr[0]}/${fr[1]} × ${fmt(b)}`),
    rel,
    x,
    y,
    [
      { text: `Hitung dengan pecahan: ${fmt(p)}% × ${fmt(a)} = ${fmt(x)}.`, trickId: 'perbandingan-kuantitatif:sederhanakan-dulu' },
      { text: `y = ${fmt(b)} : ${fr[1]} × ${fr[0]} = ${fmt(y)}.` },
      { text: `${fmt(x)} ${rel === 'gt' ? '>' : rel === 'lt' ? '<' : '='} ${fmt(y)}.` },
    ],
    ['perbandingan-kuantitatif:sederhanakan-dulu', 'berhitung:persen-pecahan'],
  )
}

function tukarPersen(rng: Rng, seed: number): Question {
  const a = rng.int(12, 95)
  const b = rng.int(12, 95)
  if (a === b) return tukarPersen(rng, seed)
  return finish(
    rng,
    seed,
    ask(`x = ${a}% dari ${b}`, `y = ${b}% dari ${a}`),
    'eq',
    (a * b) / 100,
    (a * b) / 100,
    [
      { text: `Tidak perlu menghitung: ${a}% × ${b} = ${a} × ${b} / 100 dan ${b}% × ${a} = ${b} × ${a} / 100.`, trickId: 'perbandingan-kuantitatif:tukar-persen' },
      { text: `Keduanya sama dengan ${fmt((a * b) / 100)}, jadi x = y.` },
    ],
    ['perbandingan-kuantitatif:tukar-persen'],
  )
}

function pecahanDesimal(rng: Rng, seed: number): Question {
  const [n, d] = rng.pick([
    [5, 7],
    [7, 9],
    [4, 7],
    [5, 9],
    [7, 11],
    [8, 11],
    [9, 13],
    [6, 7],
    [3, 7],
    [11, 13],
  ])
  const exact = n / d
  const delta = rng.pick([-0.02, -0.01, 0.01, 0.02])
  const dec = Math.round((exact + delta) * 100) / 100
  const rel = relOf(exact, dec)
  return finish(
    rng,
    seed,
    ask(`x = ${n}/${d}`, `y = ${fmt(dec)}`),
    rel,
    exact,
    dec,
    [
      { text: `Ubah y menjadi pecahan per 100: ${fmt(dec)} = ${Math.round(dec * 100)}/100. Bandingkan silang ${n} × 100 dengan ${Math.round(dec * 100)} × ${d}.`, trickId: 'perbandingan-kuantitatif:sederhanakan-dulu' },
      { text: `${n * 100} ${rel === 'gt' ? '>' : '<'} ${Math.round(dec * 100) * d}, jadi x ${rel === 'gt' ? '>' : '<'} y (${n}/${d} ≈ ${fmt(Math.round(exact * 10000) / 10000)}).` },
    ],
    ['perbandingan-kuantitatif:sederhanakan-dulu'],
  )
}

function variabelAmbigu(rng: Rng, seed: number): Question {
  const kind = rng.pick(['kuadrat', 'rentang', 'akar-persamaan'] as const)
  if (kind === 'kuadrat') {
    const k = rng.int(3, 12)
    return finish(
      rng,
      seed,
      ask(`x² = ${k * k}`, `y = ${k}`),
      'unknown',
      null,
      null,
      [
        { text: `x² = ${k * k} berarti x = ${k} atau x = −${k}.`, trickId: 'perbandingan-kuantitatif:uji-nilai' },
        { text: `Uji: jika x = ${k} maka x = y; jika x = −${k} maka x < y. Hubungannya berubah-ubah → tidak dapat ditentukan.`, trickId: 'perbandingan-kuantitatif:uji-nilai' },
      ],
      ['perbandingan-kuantitatif:uji-nilai'],
    )
  }
  if (kind === 'rentang') {
    const lo = rng.int(2, 10)
    const hi = lo + rng.int(4, 7)
    const y = rng.int(lo + 2, hi - 2)
    return finish(
      rng,
      seed,
      ask(`x adalah bilangan bulat dengan ${lo} < x < ${hi}`, `y = ${y}`),
      'unknown',
      null,
      null,
      [
        { text: `x bisa bernilai ${lo + 1} sampai ${hi - 1}.`, trickId: 'perbandingan-kuantitatif:uji-nilai' },
        { text: `Uji: x = ${lo + 1} memberi x < y, sedangkan x = ${hi - 1} memberi x > y → tidak dapat ditentukan.` },
      ],
      ['perbandingan-kuantitatif:uji-nilai'],
    )
  }
  const r1 = rng.int(1, 5)
  const r2 = r1 + rng.int(2, 5)
  const yv = (r1 + r2) / 2
  const b = r1 + r2
  const c = r1 * r2
  return finish(
    rng,
    seed,
    ask(`x² − ${b}x + ${c} = 0`, `y = ${fmt(yv)}`),
    'unknown',
    null,
    null,
    [
      { text: `Faktorkan: (x − ${r1})(x − ${r2}) = 0, jadi x = ${r1} atau x = ${r2}.`, trickId: 'perbandingan-kuantitatif:uji-nilai' },
      { text: `y = ${fmt(yv)} ada di antara keduanya: x = ${r1} < y tetapi x = ${r2} > y → tidak dapat ditentukan.` },
    ],
    ['perbandingan-kuantitatif:uji-nilai'],
  )
}

function persamaan(rng: Rng, seed: number): Question {
  const x = rng.int(3, 20)
  const a = rng.int(2, 6)
  const c = rng.int(1, a - 1)
  const b = rng.int(1, 15)
  const right = (a - c) * x + b // a·x + b = c·x + right  ⇔ (a − c)x = right − b
  const base = rng.pick([2, 3])
  const exp = base === 2 ? rng.int(3, 5) : rng.int(2, 3)
  const off = rng.int(-6, 6)
  const y = base ** exp + off
  const rel = relOf(x, y)
  const offText = off === 0 ? '' : off > 0 ? ` + ${off}` : ` − ${Math.abs(off)}`
  const sup = ({ 2: '²', 3: '³', 4: '⁴', 5: '⁵' } as Record<number, string>)[exp]
  const cx = c === 1 ? 'x' : `${c}x`
  const kx = a - c === 1 ? 'x' : `${a - c}x`
  return finish(
    rng,
    seed,
    ask(`${a}x + ${b} = ${cx} + ${right}`, `y = ${base}${sup}${offText}`),
    rel,
    x,
    y,
    [
      { text: `${a}x − ${cx} = ${right} − ${b} → ${kx} = ${right - b} → x = ${x}.`, trickId: 'perbandingan-kuantitatif:sederhanakan-dulu' },
      { text: `y = ${base ** exp}${offText} = ${y}.` },
      { text: `${x} ${rel === 'gt' ? '>' : rel === 'lt' ? '<' : '='} ${y}.` },
    ],
    ['perbandingan-kuantitatif:sederhanakan-dulu'],
  )
}

function geometri(rng: Rng, seed: number): Question {
  const s = rng.int(4, 20)
  const r = rng.pick([7, 14, 21, 3.5, 10.5])
  const x = 4 * s
  const y = 2 * (22 / 7) * r
  const rel = relOf(x, y)
  return finish(
    rng,
    seed,
    ask(`x = keliling persegi dengan sisi ${s} cm`, `y = keliling lingkaran dengan jari-jari ${fmt(r)} cm (π = 22/7)`),
    rel,
    x,
    y,
    [
      { text: `Keliling persegi = 4 × ${s} = ${x} cm.`, trickId: 'perbandingan-kuantitatif:sederhanakan-dulu' },
      { text: `Keliling lingkaran = 2 × 22/7 × ${fmt(r)} = ${fmt(y)} cm.` },
      { text: `${x} ${rel === 'gt' ? '>' : rel === 'lt' ? '<' : '='} ${fmt(y)}.` },
    ],
    ['perbandingan-kuantitatif:sederhanakan-dulu'],
  )
}

const VARIANTS: [number, (rng: Rng, seed: number) => Question][] = [
  [3, numerik],
  [2, tukarPersen],
  [2, pecahanDesimal],
  [3, variabelAmbigu],
  [2, persamaan],
  [1, geometri],
]

export function generatePerbandinganKuantitatif(rng: Rng, seed: number): Question {
  const total = VARIANTS.reduce((s, [w]) => s + w, 0)
  let r = rng.int(1, total)
  for (const [w, fn] of VARIANTS) {
    r -= w
    if (r <= 0) return fn(rng, seed)
  }
  return numerik(rng, seed)
}
