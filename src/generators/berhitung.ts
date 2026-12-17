import type { Rng } from '../lib/rng'
import { fmt, letter } from '../lib/format'
import type { Question, Step } from '../lib/types'
import { makeQuestion, nearby, placeOptions, unitDigitEliminations } from './util'

const ASK = 'Hasil dari'

function build(
  rng: Rng,
  seed: number,
  expr: string,
  value: number,
  traps: number[],
  step: number,
  steps: Step[],
  trickIds: string[],
  unitCheck = false,
): Question {
  const placed = placeOptions(
    rng,
    fmt(value),
    traps.filter((t) => t !== value && t > 0).map(fmt),
    nearby(rng, value, step, fmt),
  )
  const all = [...steps]
  if (unitCheck) {
    const elim = unitDigitEliminations(placed.options, placed.answer)
    if (elim.length > 0 && elim.length < 4) {
      all.splice(1, 0, {
        text: `Cek angka satuan dulu: hasilnya pasti berakhiran ${String(value).slice(-1)}, jadi opsi ${elim.map(letter).join(', ')} langsung gugur.`,
        trickId: 'berhitung:angka-satuan',
        eliminate: elim,
      })
    }
  }
  all.push({ text: `Jadi, jawabannya ${letter(placed.answer)} (${fmt(value)}).`, answer: placed.answer })
  return makeQuestion({ topic: 'berhitung', seed, stem: `${ASK} ${expr} adalah ...`, ...placed, steps: all, trickIds })
}

function selisihKuadrat(rng: Rng, seed: number): Question {
  if (rng.bool(0.4)) {
    // (N − k)(N + k) = N² − k²
    const N = rng.pick([20, 30, 40, 50, 60, 70, 80, 90, 100])
    const k = rng.int(1, 4)
    const a = N - k
    const b = N + k
    const value = N * N - k * k
    return build(
      rng,
      seed,
      `${fmt(a)} × ${fmt(b)}`,
      value,
      [N * N, N * N + k * k, value - 10, value + 10],
      10,
      [
        { text: `${fmt(a)} dan ${fmt(b)} mengapit ${fmt(N)} dengan jarak ${k}, jadi bentuknya (${N} − ${k})(${N} + ${k}) = ${N}² − ${k}².`, trickId: 'berhitung:selisih-kuadrat' },
        { text: `${fmt(N * N)} − ${k * k} = ${fmt(value)}. Jebakan: lupa mengurangi ${k * k} menghasilkan ${fmt(N * N)}.` },
      ],
      ['berhitung:selisih-kuadrat'],
      true,
    )
  }
  let a: number
  let b: number
  do {
    a = rng.int(31, 99)
    b = rng.int(11, a - 6)
  } while ((a + b) % 10 !== 0 && (a - b) % 10 !== 0)
  const value = a * a - b * b
  return build(
    rng,
    seed,
    `${a}² − ${b}²`,
    value,
    [(a - b) * (a - b), value + 100, value - 100, value + 10],
    10,
    [
      { text: `Jangan kuadratkan satu per satu. Pakai a² − b² = (a + b)(a − b).`, trickId: 'berhitung:selisih-kuadrat' },
      { text: `(${a} + ${b})(${a} − ${b}) = ${a + b} × ${a - b} = ${fmt(value)}.` },
    ],
    ['berhitung:selisih-kuadrat'],
    true,
  )
}

interface Frac {
  label: string
  num: number
  den: number
}

const FRACS: Frac[] = [
  { label: '12,5%', num: 1, den: 8 },
  { label: '37,5%', num: 3, den: 8 },
  { label: '62,5%', num: 5, den: 8 },
  { label: '87,5%', num: 7, den: 8 },
  { label: '25%', num: 1, den: 4 },
  { label: '75%', num: 3, den: 4 },
  { label: '33⅓%', num: 1, den: 3 },
  { label: '66⅔%', num: 2, den: 3 },
  { label: '16⅔%', num: 1, den: 6 },
  { label: '83⅓%', num: 5, den: 6 },
  { label: '0,125', num: 1, den: 8 },
  { label: '0,375', num: 3, den: 8 },
  { label: '0,625', num: 5, den: 8 },
  { label: '0,875', num: 7, den: 8 },
  { label: '0,75', num: 3, den: 4 },
]

function persenPecahan(rng: Rng, seed: number): Question {
  const [f1, f2] = rng.shuffle(FRACS).slice(0, 2)
  const x = f1.den * rng.int(6, 40)
  const y = f2.den * rng.int(4, 30)
  const v1 = (f1.num * x) / f1.den
  const v2 = (f2.num * y) / f2.den
  const plus = rng.bool(0.7) || v1 <= v2
  const value = plus ? v1 + v2 : v1 - v2
  const op = plus ? '+' : '−'
  return build(
    rng,
    seed,
    `${f1.label} × ${fmt(x)} ${op} ${f2.label} × ${fmt(y)}`,
    value,
    [plus ? v1 + v2 + f2.num : v1 - v2 + f2.num, plus ? v1 - v2 : v1 + v2, value + 5, value - 5].filter((t) => t > 0),
    rng.pick([2, 3, 5]),
    [
      { text: `Ubah ke pecahan: ${f1.label} = ${f1.num}/${f1.den} dan ${f2.label} = ${f2.num}/${f2.den}.`, trickId: 'berhitung:persen-pecahan' },
      { text: `${f1.num}/${f1.den} × ${fmt(x)} = ${fmt(x)} : ${f1.den} × ${f1.num} = ${fmt(v1)}; ${f2.num}/${f2.den} × ${fmt(y)} = ${fmt(y)} : ${f2.den} × ${f2.num} = ${fmt(v2)}.` },
      { text: `${fmt(v1)} ${op} ${fmt(v2)} = ${fmt(value)}.` },
    ],
    ['berhitung:persen-pecahan'],
  )
}

function tukarPersen(rng: Rng, seed: number): Question {
  let x: number
  let y: number
  let value: number
  do {
    x = rng.pick([4, 8, 12, 16, 24, 28, 32, 36, 44, 48, 56, 64, 72, 88, 96])
    y = rng.pick([25, 50, 75, 125, 150, 175, 225, 250, 375, 625, 750])
    value = (x * y) / 100
  } while (!Number.isInteger(value))
  const extra = rng.bool(0.5)
  const add = extra ? rng.pick([10, 15, 20, 25, 30]) : 0
  const total = value + add
  const expr = extra ? `${x}% × ${y} + ${add}` : `${x}% × ${y}`
  return build(
    rng,
    seed,
    expr,
    total,
    [total * 10, Math.round(total / 10) || total + 2, total + 5, total - 5].filter((t) => t > 0),
    Math.max(2, Math.round(total / 10)),
    [
      { text: `a% dari b = b% dari a. Jadi ${x}% × ${y} = ${y}% × ${x} = ${fmt(y / 100)} × ${x}.`, trickId: 'berhitung:tukar-persen' },
      { text: `${fmt(y / 100)} × ${x} = ${fmt(value)}${extra ? `, lalu ditambah ${add} = ${fmt(total)}` : ''}.` },
    ],
    ['berhitung:tukar-persen'],
  )
}

function kompensasi(rng: Rng, seed: number): Question {
  const kind = rng.pick(['kali25', 'kali5', 'bagi', 'desimal'] as const)
  if (kind === 'kali25') {
    const a = rng.pick([25, 125, 75])
    const factor = a === 125 ? 8 : 4
    const b = factor * rng.int(3, 30)
    const value = a * b
    const a2 = a * factor
    const b2 = b / factor
    return build(
      rng,
      seed,
      `${a} × ${fmt(b)}`,
      value,
      [value + 100, value - 100, value + 25, (a * b) / 10],
      a,
      [
        { text: `${a} × ${factor} = ${fmt(a2)} (bilangan bulat), jadi kalikan ${a} dengan ${factor} dan bagi ${fmt(b)} dengan ${factor}.`, trickId: 'berhitung:kompensasi-faktor' },
        { text: `${fmt(a2)} × ${fmt(b2)} = ${fmt(value)}.` },
      ],
      ['berhitung:kompensasi-faktor'],
      true,
    )
  }
  if (kind === 'kali5') {
    const a = rng.pick([15, 35, 45, 55, 65])
    const b = 2 * rng.int(6, 49)
    const value = a * b
    return build(
      rng,
      seed,
      `${a} × ${b}`,
      value,
      [value + 10, value - 10, value + 100, (a + 1) * b],
      10,
      [
        { text: `Bilangan berakhiran 5 dikali 2 menjadi bulat puluhan: ${a} × 2 = ${a * 2}, lalu ${b} : 2 = ${b / 2}.`, trickId: 'berhitung:kompensasi-faktor' },
        { text: `${a * 2} × ${b / 2} = ${fmt(value)}.` },
      ],
      ['berhitung:kompensasi-faktor'],
      true,
    )
  }
  if (kind === 'bagi') {
    const d = rng.pick([5, 15, 25, 35, 45, 125])
    const factor = d === 125 ? 8 : d === 25 ? 4 : 2
    const q = rng.int(6, 60)
    const n = d * q
    return build(
      rng,
      seed,
      `${fmt(n)} : ${d}`,
      q,
      [q + 1, q - 1, q + 2, q * 10],
      1,
      [
        { text: `Pada pembagian, kalikan pembilang dan penyebut dengan angka yang sama (${factor}) agar penyebutnya bulat.`, trickId: 'berhitung:kompensasi-faktor' },
        { text: `${fmt(n)} : ${d} = ${fmt(n * factor)} : ${d * factor} = ${fmt(q)}.` },
      ],
      ['berhitung:kompensasi-faktor'],
    )
  }
  // desimal: 2,5 × 4,8 = (2,5 × 4) × 1,2
  const a = rng.pick([2.5, 1.25, 0.25, 7.5, 12.5])
  const factor = a === 1.25 || a === 12.5 ? 8 : 4
  const bTimes10 = factor * rng.int(3, 24)
  const b = bTimes10 / 10
  const value = Math.round(a * b * 1000) / 1000
  return build(
    rng,
    seed,
    `${fmt(a)} × ${fmt(b)}`,
    value,
    [value * 10, value / 10, value + 1, value - 1].map((v) => Math.round(v * 1000) / 1000),
    1,
    [
      { text: `${fmt(a)} × ${factor} = ${fmt(a * factor)} (bulat). Kalikan ${fmt(a)} dengan ${factor} dan bagi ${fmt(b)} dengan ${factor}.`, trickId: 'berhitung:kompensasi-faktor' },
      { text: `${fmt(a * factor)} × ${fmt(b / factor)} = ${fmt(value)}. Cek perkiraan: ${fmt(a)} × ${fmt(b)} ≈ ${fmt(Math.round(a * b))}.`, trickId: 'tiu-strategi:cek-perkiraan' },
    ],
    ['berhitung:kompensasi-faktor', 'tiu-strategi:cek-perkiraan'],
  )
}

const VARIANTS = [selisihKuadrat, persenPecahan, tukarPersen, kompensasi]

export function generateBerhitung(rng: Rng, seed: number): Question {
  return rng.pick(VARIANTS)(rng, seed)
}
