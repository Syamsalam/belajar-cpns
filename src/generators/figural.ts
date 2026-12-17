import type { Rng } from '../lib/rng'
import { letter } from '../lib/format'
import { figureKey, mirrorFigure, rotateFigure, sameUpToRotation, scaleFigure, swapFill } from '../lib/figure'
import type { FigureElement, FigureSpec, FillKind, Question, ShapeKind, Step } from '../lib/types'
import { makeQuestion } from './util'

const GLYPHS: ShapeKind[] = ['glyph-f', 'glyph-l', 'glyph-flag', 'glyph-s']
const LABELS = ['A', 'B', 'C', 'D', 'E']

const el = (shape: ShapeKind, x: number, y: number, size: number, rotation = 0, fill: FillKind = 'none', mirror = false): FigureElement => ({
  shape,
  x,
  y,
  size,
  rotation,
  fill,
  mirror,
})
const fig = (...elements: FigureElement[]): FigureSpec => ({ elements, frame: 'square' })

const dirText = (deg: number) => {
  const a = Math.abs(deg) % 360
  return `${a}° ${deg > 0 ? 'searah' : 'berlawanan arah'} jarum jam`
}

interface Candidate {
  fig: FigureSpec
  /** Short reason why this option is wrong (shown when it is crossed out). */
  why: string
}

interface PlacedFigures {
  figures: FigureSpec[]
  answer: number
  why: (string | null)[]
}

/** Places the correct figure among 4 visually distinct distractors. */
function placeFigures(rng: Rng, correct: FigureSpec, candidates: Candidate[], fallback: () => Candidate): PlacedFigures {
  const seen = new Set([figureKey(correct)])
  const picked: Candidate[] = []
  const tryAdd = (c: Candidate) => {
    const k = figureKey(c.fig)
    if (picked.length < 4 && !seen.has(k)) {
      seen.add(k)
      picked.push(c)
    }
  }
  candidates.forEach(tryAdd)
  for (let guard = 0; picked.length < 4; guard++) {
    if (guard > 300) throw new Error('figural: pengecoh tidak cukup')
    tryAdd(fallback())
  }
  const order = rng.shuffle(picked)
  const answer = rng.int(0, 4)
  const figures = order.map((c) => c.fig)
  const why: (string | null)[] = order.map((c) => c.why)
  figures.splice(answer, 0, correct)
  why.splice(answer, 0, null)
  return { figures, answer, why }
}

function eliminationSteps(p: PlacedFigures, max: number, trickId: string): Step[] {
  return p.why
    .map((w, i) => ({ w, i }))
    .filter((x) => x.w !== null)
    .slice(0, max)
    .map(({ w, i }) => ({ text: `Coret ${letter(i)}: ${w}.`, eliminate: [i], trickId }))
}

// ---------------------------------------------------------------- serial

function serialRotasi(rng: Rng, seed: number): Question {
  const shape = rng.pick(GLYPHS)
  const fill = rng.pick<FillKind>(['none', 'solid', 'hatch'])
  const step = rng.pick([45, 90, 135]) * (rng.bool() ? 1 : -1)
  const r0 = rng.int(0, 7) * 45
  const frame = (i: number) => fig(el(shape, 50, 50, 60, r0 + i * step, fill))
  const correct = frame(4)
  const placed = placeFigures(
    rng,
    correct,
    [
      { fig: frame(3), why: 'itu gambar ke-4 (belum diputar lagi)' },
      { fig: mirrorFigure(correct), why: 'bentuknya terbalik (cermin), bukan hasil putaran' },
      { fig: frame(5), why: 'diputar dua langkah sekaligus' },
      { fig: fig(el(shape, 50, 50, 60, r0 - 4 * step, fill)), why: 'arah putarannya terbalik' },
      { fig: rotateFigure(correct, 180), why: 'sudutnya tidak sesuai pola' },
    ],
    () => ({ fig: fig(el(shape, 50, 50, 60, rng.int(0, 7) * 45, fill, rng.bool())), why: 'sudutnya tidak sesuai pola' }),
  )
  const steps: Step[] = [
    { text: `Lacak satu ujung bangun dari gambar ke gambar: setiap langkah bangun berputar ${dirText(step)}.`, trickId: 'figural-serial:pola-rotasi' },
    ...eliminationSteps(placed, 2, 'figural-serial:pola-rotasi'),
    { text: `Gambar berikutnya = gambar ke-4 diputar lagi ${dirText(step)} → gambar ${letter(placed.answer)}.`, answer: placed.answer },
  ]
  return makeQuestion({
    topic: 'figural-serial',
    seed,
    stem: 'Gambar yang tepat untuk melanjutkan pola berikut adalah ...',
    stemFigures: [frame(0), frame(1), frame(2), frame(3), null],
    figureLayout: 'series',
    options: LABELS,
    optionFigures: placed.figures,
    answer: placed.answer,
    steps,
    trickIds: ['figural-serial:pola-rotasi'],
  })
}

function serialPosisi(rng: Rng, seed: number): Question {
  const center = rng.pick<ShapeKind>(['square', 'circle', 'hexagon', 'diamond'])
  const s = rng.pick([1, 2, 3]) * (rng.bool() ? 1 : -1)
  const start = rng.int(0, 7)
  const fills: FillKind[] = rng.bool() ? ['solid', 'none'] : ['none', 'solid']
  const dotAt = (k: number) => {
    const a = ((((start + k) % 8) + 8) % 8) * 45 - 90
    const t = (a * Math.PI) / 180
    return el('dot', Math.round((50 + 36 * Math.cos(t)) * 100) / 100, Math.round((50 + 36 * Math.sin(t)) * 100) / 100, 12, 0, 'solid')
  }
  const frame = (i: number, fillIdx = i % 2, pos = i * s) => fig(el(center, 50, 50, 44, 0, fills[fillIdx]), dotAt(pos))
  const correct = frame(4)
  const placed = placeFigures(
    rng,
    correct,
    [
      { fig: frame(4, 1), why: 'posisi titik benar, tetapi arsirannya salah (harus berselang-seling)' },
      { fig: frame(4, 0, 3 * s), why: 'titik belum berpindah (sama dengan gambar ke-4)' },
      { fig: frame(4, 0, 5 * s), why: 'titik berpindah terlalu jauh' },
      { fig: frame(4, 1, 5 * s), why: 'posisi titik dan arsirannya sama-sama salah' },
      { fig: frame(3), why: 'itu gambar ke-4' },
    ],
    () => ({ fig: frame(4, rng.int(0, 1), rng.int(0, 7)), why: 'posisi titik tidak sesuai pola' }),
  )
  const steps: Step[] = [
    { text: `Pecah menjadi dua atribut. Titik kecil berpindah ${Math.abs(s)} posisi ${s > 0 ? 'searah' : 'berlawanan arah'} jarum jam setiap langkah.`, trickId: 'figural-serial:pola-posisi' },
    { text: `Bangun di tengah berselang-seling ${fills[0] === 'solid' ? 'hitam–putih' : 'putih–hitam'}, jadi gambar ke-5 sama arsirannya dengan gambar ke-1, ke-3 (${fills[0] === 'solid' ? 'hitam' : 'putih'}).`, trickId: 'figural-serial:pola-arsiran' },
    ...eliminationSteps(placed, 2, 'figural-serial:pola-posisi'),
    { text: `Gambar yang memenuhi kedua pola adalah ${letter(placed.answer)}.`, answer: placed.answer },
  ]
  return makeQuestion({
    topic: 'figural-serial',
    seed,
    stem: 'Gambar yang tepat untuk melanjutkan pola berikut adalah ...',
    stemFigures: [frame(0), frame(1), frame(2), frame(3), null],
    figureLayout: 'series',
    options: LABELS,
    optionFigures: placed.figures,
    answer: placed.answer,
    steps,
    trickIds: ['figural-serial:pola-posisi', 'figural-serial:pola-arsiran'],
  })
}

const GRID: [number, number][] = [
  [26, 26],
  [50, 26],
  [74, 26],
  [26, 50],
  [50, 50],
  [74, 50],
  [26, 74],
  [50, 74],
  [74, 74],
]

function serialJumlah(rng: Rng, seed: number): Question {
  const up = rng.bool()
  const n0 = up ? rng.int(1, 2) : rng.int(8, 9)
  const d = up ? 1 : -1
  const shapes: ShapeKind[] = rng.shuffle<ShapeKind>(['circle', 'square', 'triangle']).slice(0, 2)
  const fill = rng.pick<FillKind>(['solid', 'none'])
  const frame = (i: number, count = n0 + i * d, shapeIdx = i % 2) =>
    fig(...GRID.slice(0, count).map(([x, y]) => el(shapes[shapeIdx], x, y, 16, 0, fill)))
  const correct = frame(4)
  const n = n0 + 4 * d
  const placed = placeFigures(
    rng,
    correct,
    [
      { fig: frame(4, n + d), why: `jumlahnya ${n + d}, padahal seharusnya ${n}` },
      { fig: frame(4, n, 1), why: 'jumlahnya benar, tetapi bentuknya tidak berselang-seling' },
      { fig: frame(4, n - d), why: `jumlahnya ${n - d} (sama dengan gambar ke-4)` },
      { fig: frame(4, n + d, 1), why: 'jumlah dan bentuknya salah' },
      { fig: frame(4, n + 2 * d), why: 'jumlahnya berubah terlalu banyak' },
    ],
    () => ({ fig: frame(4, Math.max(1, Math.min(9, n + rng.int(-3, 3))), rng.int(0, 1)), why: 'jumlahnya tidak sesuai pola' }),
  )
  const steps: Step[] = [
    { text: `Hitung elemen tiap gambar: ${[0, 1, 2, 3].map((i) => n0 + i * d).join(', ')} → ${up ? 'bertambah' : 'berkurang'} 1 setiap langkah, jadi gambar ke-5 berisi ${n} elemen.`, trickId: 'figural-serial:pola-jumlah' },
    { text: `Bentuknya berselang-seling (${shapes[0] === 'circle' ? 'lingkaran' : shapes[0] === 'square' ? 'persegi' : 'segitiga'} pada gambar ganjil), jadi gambar ke-5 memakai bentuk yang sama dengan gambar ke-1.`, trickId: 'figural-serial:pola-arsiran' },
    ...eliminationSteps(placed, 2, 'figural-serial:pola-jumlah'),
    { text: `Jawabannya ${letter(placed.answer)}.`, answer: placed.answer },
  ]
  return makeQuestion({
    topic: 'figural-serial',
    seed,
    stem: 'Gambar yang tepat untuk melanjutkan pola berikut adalah ...',
    stemFigures: [frame(0), frame(1), frame(2), frame(3), null],
    figureLayout: 'series',
    options: LABELS,
    optionFigures: placed.figures,
    answer: placed.answer,
    steps,
    trickIds: ['figural-serial:pola-jumlah'],
  })
}

export function generateFiguralSerial(rng: Rng, seed: number): Question {
  return rng.pick([serialRotasi, serialRotasi, serialPosisi, serialJumlah])(rng, seed)
}

// ---------------------------------------------------------------- ketidaksamaan

function ketidaksamaanCermin(rng: Rng, seed: number): Question {
  for (let attempt = 0; attempt < 50; attempt++) {
    const shape = rng.pick(GLYPHS)
    const fill = rng.pick<FillKind>(['none', 'solid', 'hatch'])
    const withDot = rng.bool(0.5)
    const base = withDot ? fig(el(shape, 46, 50, 56, 0, fill), el('dot', 78, 24, 10, 0, 'solid')) : fig(el(shape, 50, 50, 60, 0, fill))
    const angles = rng.shuffle([0, 45, 90, 135, 180, 225, 270, 315]).slice(0, 5)
    const odd = rotateFigure(mirrorFigure(base), angles[4])
    const rotated = angles.slice(0, 4).map((a) => rotateFigure(base, a))
    // The four rotations must look different from each other, and the mirror image must not be a rotation.
    if (new Set(rotated.map(figureKey)).size < 4 || rotated.some((f) => sameUpToRotation(f, odd))) continue
    const placed = placeFigures(
      rng,
      odd,
      rotated.map((f) => ({ fig: f, why: 'cocok dengan gambar lain setelah diputar' })),
      () => {
        throw new Error('unreachable')
      },
    )
    const same = placed.why.map((w, i) => (w ? i : -1)).filter((i) => i >= 0)
    const steps: Step[] = [
      {
        text: 'Pilih satu gambar sebagai patokan, lalu putar di kepala untuk dicocokkan dengan gambar lain. Gambar hasil putaran tetap sama bentuknya.',
        trickId: 'figural-ketidaksamaan:cermin-vs-rotasi',
      },
      { text: `Gambar ${same.map(letter).join(', ')} saling cocok setelah diputar.`, eliminate: same, trickId: 'figural-ketidaksamaan:cermin-vs-rotasi' },
      {
        text: `Gambar ${letter(placed.answer)} tidak pernah cocok walaupun diputar ke arah mana pun — ia adalah pencerminan (terbalik kiri-kanan). Jawabannya ${letter(placed.answer)}.`,
        answer: placed.answer,
      },
    ]
    return makeQuestion({
      topic: 'figural-ketidaksamaan',
      seed,
      stem: 'Gambar yang berbeda dari keempat gambar lainnya adalah ...',
      options: LABELS,
      optionFigures: placed.figures,
      answer: placed.answer,
      steps,
      trickIds: ['figural-ketidaksamaan:cermin-vs-rotasi'],
    })
  }
  throw new Error('figural-ketidaksamaan: gagal membuat soal')
}

function ketidaksamaanJumlah(rng: Rng, seed: number): Question {
  const n = rng.int(4, 7)
  const oddN = n + (rng.bool() ? 1 : -1)
  const make = (count: number) => {
    const spots = rng.shuffle(GRID).slice(0, count)
    return fig(...spots.map(([x, y]) => el(rng.pick<ShapeKind>(['circle', 'square', 'triangle', 'star']), x, y, 17, 0, rng.pick<FillKind>(['solid', 'none']))))
  }
  const odd = make(oddN)
  const others: Candidate[] = Array.from({ length: 4 }, () => ({ fig: make(n), why: `berisi ${n} elemen, sama dengan yang lain` }))
  const placed = placeFigures(rng, odd, others, () => ({ fig: make(n), why: `berisi ${n} elemen` }))
  const steps: Step[] = [
    { text: 'Bentuk dan warnanya acak, jadi yang menentukan bukan bentuk. Hitung jumlah elemen di setiap gambar.', trickId: 'figural-ketidaksamaan:hitung-elemen' },
    { text: `Empat gambar berisi ${n} elemen.`, eliminate: placed.why.map((w, i) => (w ? i : -1)).filter((i) => i >= 0), trickId: 'figural-ketidaksamaan:hitung-elemen' },
    { text: `Hanya gambar ${letter(placed.answer)} yang berisi ${oddN} elemen. Jawabannya ${letter(placed.answer)}.`, answer: placed.answer },
  ]
  return makeQuestion({
    topic: 'figural-ketidaksamaan',
    seed,
    stem: 'Gambar yang berbeda dari keempat gambar lainnya adalah ...',
    options: LABELS,
    optionFigures: placed.figures,
    answer: placed.answer,
    steps,
    trickIds: ['figural-ketidaksamaan:hitung-elemen'],
  })
}

export function generateFiguralKetidaksamaan(rng: Rng, seed: number): Question {
  return rng.pick([ketidaksamaanCermin, ketidaksamaanCermin, ketidaksamaanJumlah])(rng, seed)
}

// ---------------------------------------------------------------- analogi

interface Transform {
  name: string
  apply: (f: FigureSpec) => FigureSpec
}

const T: Transform[] = [
  { name: 'diputar 90° searah jarum jam', apply: (f) => rotateFigure(f, 90) },
  { name: 'diputar 90° berlawanan arah jarum jam', apply: (f) => rotateFigure(f, -90) },
  { name: 'diputar 180°', apply: (f) => rotateFigure(f, 180) },
  { name: 'dicerminkan kiri-kanan', apply: mirrorFigure },
  { name: 'diputar 90° searah jarum jam lalu arsirannya dibalik', apply: (f) => swapFill(rotateFigure(f, 90)) },
  { name: 'dicerminkan lalu arsirannya dibalik', apply: (f) => swapFill(mirrorFigure(f)) },
  { name: 'diperbesar lalu arsirannya dibalik', apply: (f) => swapFill(scaleFigure(f, 1.35)) },
]

function composite(rng: Rng, avoid?: ShapeKind): FigureSpec {
  const shape = rng.pick(GLYPHS.filter((g) => g !== avoid))
  const fill = rng.pick<FillKind>(['none', 'solid'])
  const r = rng.int(0, 3) * 90
  const small = rng.pick<ShapeKind>(['circle', 'triangle', 'square'])
  const smallFill: FillKind = fill === 'solid' ? 'none' : 'solid'
  return fig(el(shape, 44, 54, 44, r, fill), el(small, 74, 24, 18, 0, smallFill))
}

export function generateFiguralAnalogi(rng: Rng, seed: number): Question {
  const t = rng.pick(T)
  const A = composite(rng)
  const C = composite(rng, A.elements[0].shape)
  const B = t.apply(A)
  const correct = t.apply(C)
  const others = rng.shuffle(T.filter((x) => x !== t))
  const placed = placeFigures(
    rng,
    correct,
    [
      ...others.slice(0, 3).map((o) => ({ fig: o.apply(C), why: `itu C yang ${o.name}` })),
      { fig: C, why: 'itu gambar C tanpa perubahan' },
      ...others.slice(3).map((o) => ({ fig: o.apply(C), why: `itu C yang ${o.name}` })),
    ],
    () => ({ fig: rotateFigure(C, rng.pick([45, 135, 225, 315])), why: 'sudut putarnya tidak sesuai' }),
  )
  const steps: Step[] = [
    { text: `Bandingkan gambar pertama dan kedua: gambar pertama ${t.name}.`, trickId: 'figural-analogi:cari-transformasi' },
    { text: 'Terapkan perubahan yang sama persis pada gambar ketiga. Periksa satu atribut dulu (arah/posisi), baru atribut lain (arsiran/ukuran).', trickId: 'figural-analogi:satu-atribut' },
    ...eliminationSteps(placed, 2, 'figural-analogi:satu-atribut'),
    { text: `Gambar ketiga yang ${t.name} adalah gambar ${letter(placed.answer)}.`, answer: placed.answer },
  ]
  return makeQuestion({
    topic: 'figural-analogi',
    seed,
    stem: 'Perhatikan hubungan gambar pertama dan kedua. Gambar yang tepat untuk mengisi tanda tanya adalah ...',
    stemFigures: [A, B, C, null],
    figureLayout: 'analogy',
    options: LABELS,
    optionFigures: placed.figures,
    answer: placed.answer,
    steps,
    trickIds: ['figural-analogi:cari-transformasi', 'figural-analogi:satu-atribut'],
  })
}
