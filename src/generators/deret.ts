import type { Rng } from '../lib/rng'
import { fmt, letter } from '../lib/format'
import type { Question } from '../lib/types'
import { makeQuestion, nearby, placeOptions } from './util'

const seq = (xs: number[]) => xs.map(fmt).join(', ')
const diffs = (xs: number[]) => xs.slice(1).map((x, i) => x - xs[i])
const signed = (n: number) => (n >= 0 ? `+${fmt(n)}` : `−${fmt(Math.abs(n))}`)
const signedList = (xs: number[]) => xs.map(signed).join(', ')
const L = (n: number) => String.fromCharCode(64 + n)

function finish(rng: Rng, seed: number, stem: string, value: number, traps: number[], step: number, steps: Question['steps'], trickIds: string[]): Question {
  const show = (n: number) => fmt(n)
  const placed = placeOptions(
    rng,
    show(value),
    traps.filter((t) => t !== value && t > 0).map(show),
    nearby(rng, value, step, show),
  )
  const all = [...(steps ?? [])]
  all.push({ text: `Jadi, jawabannya ${letter(placed.answer)} (${show(value)}).`, answer: placed.answer })
  return makeQuestion({ topic: 'deret', seed, stem, ...placed, steps: all, trickIds })
}

const NEXT = 'Bilangan yang tepat untuk melanjutkan deret berikut adalah ...'

function selisih(rng: Rng, seed: number): Question {
  const d = rng.pick([3, 4, 5, 6, 7, 8, 9, 11, 12, 15, -3, -4, -5, -6, -7, -8])
  const start = d < 0 ? rng.int(10, 40) + 8 * Math.abs(d) : rng.int(2, 60)
  const terms = Array.from({ length: 7 }, (_, i) => start + i * d)
  const askMiddle = rng.bool(0.35)
  if (askMiddle) {
    const hole = rng.int(2, 4)
    const shown = terms.slice(0, 6).map((t, i) => (i === hole ? '?' : fmt(t)))
    const value = terms[hole]
    return finish(
      rng,
      seed,
      `Bilangan yang tepat untuk mengisi tanda tanya pada deret ${shown.join(', ')} adalah ...`,
      value,
      [value + d, value - d, value + 1, value - 1],
      Math.abs(d) > 4 ? 2 : 1,
      [
        { text: `Cek selisih antarsuku yang berdampingan: ${signed(terms[1] - terms[0])} dan seterusnya. Pola: selalu ${signed(d)}.`, trickId: 'deret:selisih' },
        { text: `Suku yang hilang = suku sebelumnya ${signed(d)} = ${fmt(terms[hole - 1])} ${d >= 0 ? '+' : '−'} ${fmt(Math.abs(d))} = ${fmt(value)}. Cek ke suku sesudahnya: ${fmt(value)} ${d >= 0 ? '+' : '−'} ${fmt(Math.abs(d))} = ${fmt(terms[hole + 1])} ✔.` },
      ],
      ['deret:selisih'],
    )
  }
  const shown = terms.slice(0, 6)
  const value = terms[6]
  return finish(
    rng,
    seed,
    `${NEXT}\n${seq(shown)}, ...`,
    value,
    [value + d, value - 1, value + 1, value + 2 * d],
    Math.abs(d) > 4 ? 2 : 1,
    [
      { text: `Selisih antarsuku: ${signedList(diffs(shown))} → selisihnya tetap ${signed(d)}.`, trickId: 'deret:selisih' },
      { text: `Suku berikutnya = ${fmt(shown[5])} ${d >= 0 ? '+' : '−'} ${fmt(Math.abs(d))} = ${fmt(value)}.` },
    ],
    ['deret:selisih'],
  )
}

function bertingkat(rng: Rng, seed: number): Question {
  const a = rng.int(1, 25)
  const d0 = rng.int(1, 6)
  const k = rng.pick([1, 2, 2, 3])
  const terms = [a]
  for (let i = 0; i < 6; i++) terms.push(terms[i] + d0 + i * k)
  const shown = terms.slice(0, 6)
  const value = terms[6]
  const ds = diffs(shown)
  const lastD = ds[ds.length - 1]
  return finish(
    rng,
    seed,
    `${NEXT}\n${seq(shown)}, ...`,
    value,
    [shown[5] + lastD, value + k, value - k, value + 1],
    1,
    [
      { text: `Selisih tingkat pertama: ${signedList(ds)} → tidak tetap.`, trickId: 'deret:selisih' },
      { text: `Selisih dari selisih tersebut selalu ${signed(k)} → ini deret bertingkat. Selisih berikutnya = ${fmt(lastD)} + ${fmt(k)} = ${fmt(lastD + k)}.`, trickId: 'deret:bertingkat' },
      { text: `Suku berikutnya = ${fmt(shown[5])} + ${fmt(lastD + k)} = ${fmt(value)}. Jebakan: menambah ${fmt(lastD)} lagi menghasilkan ${fmt(shown[5] + lastD)}.` },
    ],
    ['deret:bertingkat', 'deret:selisih'],
  )
}

function kaliTambah(rng: Rng, seed: number): Question {
  const m = rng.pick([2, 2, 2, 3])
  const c = rng.pick(m === 3 ? [-1, 0, 1] : [-3, -1, 0, 1, 2, 3])
  const start = m === 3 ? rng.int(1, 3) : rng.int(2, 6)
  const terms = [start]
  for (let i = 0; i < 5; i++) terms.push(terms[i] * m + c)
  const shown = terms.slice(0, 5)
  const value = terms[5]
  const cText = c === 0 ? '' : c > 0 ? ` + ${c}` : ` − ${Math.abs(c)}`
  return finish(
    rng,
    seed,
    `${NEXT}\n${seq(shown)}, ...`,
    value,
    [shown[4] * m, shown[4] * m + c + 1, shown[4] * m + c - 1, shown[4] + diffs(shown)[3] * m],
    Math.max(2, Math.abs(c) + 1),
    [
      { text: `Selisihnya ${signedList(diffs(shown))} — melonjak cepat (kira-kira ×${m}). Itu tanda pola perkalian.`, trickId: 'deret:selisih' },
      { text: `Uji pola ×${m}${cText}: ${fmt(shown[0])}×${m}${cText} = ${fmt(shown[1])}, ${fmt(shown[1])}×${m}${cText} = ${fmt(shown[2])} ✔.`, trickId: 'deret:kali-tambah' },
      { text: `Suku berikutnya = ${fmt(shown[4])}×${m}${cText} = ${fmt(value)}.` },
    ],
    ['deret:kali-tambah'],
  )
}

function selangSeling(rng: Rng, seed: number): Question {
  const oddKind = rng.pick(['tambah', 'kali'] as const)
  const p = rng.int(2, 9)
  const q = rng.pick([3, 4, 5, 6, 7, 10, -2, -3])
  const a = oddKind === 'kali' ? rng.int(2, 5) : rng.int(1, 30)
  const b = q < 0 ? rng.int(30, 60) : rng.int(5, 40)
  const odd = Array.from({ length: 4 }, (_, i) => (oddKind === 'kali' ? a * 2 ** i : a + i * p))
  const even = Array.from({ length: 4 }, (_, i) => b + i * q)
  const terms = [odd[0], even[0], odd[1], even[1], odd[2], even[2], odd[3], even[3]]
  const askEven = rng.bool()
  const shown = askEven ? terms.slice(0, 7) : terms.slice(0, 6)
  const value = askEven ? terms[7] : terms[6]
  const oddRule = oddKind === 'kali' ? '×2' : `+${p}`
  const evenRule = signed(q)
  const groupText = askEven
    ? `Suku berikutnya adalah suku ke-8 (genap): ${fmt(even[2])} ${q >= 0 ? '+' : '−'} ${fmt(Math.abs(q))} = ${fmt(value)}.`
    : `Suku berikutnya adalah suku ke-7 (ganjil): ${fmt(odd[2])} ${oddKind === 'kali' ? '× 2' : `+ ${p}`} = ${fmt(value)}.`
  const wrongGroup = askEven ? odd[3] + (oddKind === 'kali' ? odd[3] : p) : even[3]
  return finish(
    rng,
    seed,
    `${NEXT}\n${seq(shown)}, ...`,
    value,
    [wrongGroup, shown[shown.length - 1] + (shown[shown.length - 1] - shown[shown.length - 2]), value + 1, value - 1],
    2,
    [
      { text: `Selisih antarsuku ${signedList(diffs(shown))} tidak berpola → curigai deret selang-seling.`, trickId: 'deret:selisih' },
      {
        text: `Pisahkan: suku ganjil ${seq(odd.slice(0, askEven ? 4 : 3))} (pola ${oddRule}); suku genap ${seq(even.slice(0, 3))} (pola ${evenRule}).`,
        trickId: 'deret:selang-seling',
      },
      { text: groupText },
    ],
    ['deret:selang-seling'],
  )
}

function pangkat(rng: Rng, seed: number): Question {
  const kind = rng.pick(['kuadrat', 'kuadrat-plus', 'kubik'] as const)
  const n0 = kind === 'kubik' ? rng.int(1, 3) : rng.int(1, 7)
  const c = kind === 'kuadrat-plus' ? rng.pick([-1, 1, 2, 3, -2]) : 0
  const f = (n: number) => (kind === 'kubik' ? n ** 3 : n * n + c)
  const ns = Array.from({ length: 6 }, (_, i) => n0 + i)
  const terms = ns.map(f)
  if (terms[0] <= 0) return pangkat(rng, seed)
  const shown = terms.slice(0, 5)
  const value = terms[5]
  const nNext = ns[5]
  const form = kind === 'kubik' ? (n: number) => `${n}³` : c === 0 ? (n: number) => `${n}²` : (n: number) => `${n}²${c > 0 ? '+' : '−'}${Math.abs(c)}`
  const traps =
    kind === 'kubik'
      ? [(nNext + 1) ** 3, shown[4] + (shown[4] - shown[3]), value - 1, value + 1]
      : [nNext * nNext, (nNext + 1) ** 2 + c, value + 2, shown[4] + (shown[4] - shown[3])]
  return finish(
    rng,
    seed,
    `${NEXT}\n${seq(shown)}, ...`,
    value,
    traps,
    kind === 'kubik' ? 10 : 2,
    [
      { text: `Selisih ${signedList(diffs(shown))} ${kind === 'kubik' ? 'naik sangat cepat' : 'naik 2 setiap kali'} — kenali bilangan khusus.`, trickId: 'deret:bertingkat' },
      { text: `Suku-sukunya = ${ns.slice(0, 5).map(form).join(', ')}.`, trickId: 'deret:pangkat' },
      { text: `Suku berikutnya = ${form(nNext)} = ${fmt(value)}.` },
    ],
    ['deret:pangkat'],
  )
}

function fibonacci(rng: Rng, seed: number): Question {
  const a = rng.int(1, 6)
  const b = rng.int(a, a + 6)
  const terms = [a, b]
  for (let i = 2; i < 7; i++) terms.push(terms[i - 1] + terms[i - 2])
  const shown = terms.slice(0, 6)
  const value = terms[6]
  return finish(
    rng,
    seed,
    `${NEXT}\n${seq(shown)}, ...`,
    value,
    [shown[5] + (shown[5] - shown[4]), shown[5] * 2, value + 1, value - 1],
    1,
    [
      { text: `Selisih ${signedList(diffs(shown))} ternyata sama dengan suku-suku awal deret — ciri pola penjumlahan dua suku sebelumnya.`, trickId: 'deret:selisih' },
      { text: `Cek: ${fmt(shown[0])} + ${fmt(shown[1])} = ${fmt(shown[2])}, ${fmt(shown[1])} + ${fmt(shown[2])} = ${fmt(shown[3])} ✔ (pola Fibonacci).`, trickId: 'deret:pangkat' },
      { text: `Suku berikutnya = ${fmt(shown[4])} + ${fmt(shown[5])} = ${fmt(value)}.` },
    ],
    ['deret:pangkat'],
  )
}

function huruf(rng: Rng, seed: number): Question {
  const increasing = rng.bool(0.4)
  let positions: number[]
  if (increasing) {
    const start = rng.int(1, 5)
    const s0 = rng.int(1, 2)
    positions = [start]
    for (let i = 0; i < 5; i++) positions.push(positions[i] + s0 + i)
  } else {
    const step = rng.int(2, 4)
    const start = rng.int(1, 26 - step * 5)
    positions = Array.from({ length: 6 }, (_, i) => start + i * step)
  }
  if (positions[5] > 26) return huruf(rng, seed)
  const shown = positions.slice(0, 5)
  const value = positions[5]
  const ds = diffs(shown)
  const placed = placeOptions(
    rng,
    L(value),
    [value + 1, value - 1, shown[4] + ds[3], value + 2]
      .filter((v) => v >= 1 && v <= 26 && v !== value)
      .map(L),
    () => L(Math.min(26, Math.max(1, value + rng.int(-4, 4)))),
  )
  const anchors = 'E=5, J=10, O=15, T=20, Y=25'
  const steps: Question['steps'] = [
    { text: `Ubah huruf ke angka dengan patokan ${anchors}: ${shown.map((p) => `${L(p)}=${p}`).join(', ')}.`, trickId: 'deret:huruf-ejoty' },
    increasing
      ? { text: `Selisihnya ${signedList(ds)} → naik 1 setiap kali, jadi selisih berikutnya ${signed(ds[3] + 1)}.`, trickId: 'deret:bertingkat' }
      : { text: `Selisihnya tetap ${signed(ds[0])}.`, trickId: 'deret:selisih' },
    { text: `Huruf berikutnya = ${shown[4]} ${signed(value - shown[4])} = ${value} → ${L(value)}. Jadi, jawabannya ${letter(placed.answer)}.`, answer: placed.answer },
  ]
  return makeQuestion({
    topic: 'deret',
    seed,
    stem: `Huruf yang tepat untuk melanjutkan deret berikut adalah ...\n${shown.map(L).join(', ')}, ...`,
    ...placed,
    steps,
    trickIds: ['deret:huruf-ejoty'],
  })
}

const VARIANTS: [number, (rng: Rng, seed: number) => Question][] = [
  [3, selisih],
  [3, bertingkat],
  [2, kaliTambah],
  [3, selangSeling],
  [2, pangkat],
  [1, fibonacci],
  [2, huruf],
]

export function generateDeret(rng: Rng, seed: number): Question {
  const total = VARIANTS.reduce((s, [w]) => s + w, 0)
  let r = rng.int(1, total)
  for (const [w, fn] of VARIANTS) {
    r -= w
    if (r <= 0) return fn(rng, seed)
  }
  return selisih(rng, seed)
}
