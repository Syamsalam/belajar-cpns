import type { Rng } from '../lib/rng'
import type { FigureSpec, Question, Step, TiuTopic } from '../lib/types'
import { letter } from '../lib/format'

export interface Placed {
  options: string[]
  answer: number
}

const norm = (s: string) => s.trim().toLowerCase().replace(/\s+/g, ' ')

/**
 * Puts the correct option at a random position among 4 distinct distractors.
 * Duplicates are skipped; `fallback` is called until there are enough distractors.
 */
export function placeOptions(rng: Rng, correct: string, distractors: string[], fallback: () => string): Placed {
  const seen = new Set([norm(correct)])
  const picked: string[] = []
  const tryAdd = (d: string) => {
    const k = norm(d)
    if (picked.length < 4 && k.length > 0 && !seen.has(k)) {
      seen.add(k)
      picked.push(d)
    }
  }
  distractors.forEach(tryAdd)
  for (let guard = 0; picked.length < 4; guard++) {
    if (guard > 500) throw new Error(`Tidak bisa membuat 4 pengecoh berbeda untuk "${correct}"`)
    tryAdd(fallback())
  }
  const options = rng.shuffle(picked)
  const answer = rng.int(0, 4)
  options.splice(answer, 0, correct)
  return { options, answer }
}

/** Same as placeOptions but keeps a fixed option order (used for perbandingan kuantitatif). */
export function fixedOptions(options: string[], correct: string): Placed {
  const answer = options.indexOf(correct)
  if (answer < 0) throw new Error('jawaban tidak ada di opsi')
  return { options, answer }
}

/** Fallback distractor source: values near `value` (± 1–4 steps), formatted by `show`. */
export function nearby(rng: Rng, value: number, step: number, show: (n: number) => string): () => string {
  return () => {
    const k = rng.int(1, 4) * (rng.bool() ? 1 : -1)
    const v = value + k * step
    return show(v <= 0 && value > 0 ? value + Math.abs(k) * step : v)
  }
}

export interface Draft {
  topic: TiuTopic
  seed: number
  stem: string
  options: string[]
  answer: number
  steps: Step[]
  trickIds: string[]
  stemFigures?: (FigureSpec | null)[]
  optionFigures?: FigureSpec[]
  figureLayout?: 'series' | 'analogy'
}

export function makeQuestion(d: Draft): Question {
  const steps = [...d.steps]
  const last = steps[steps.length - 1]
  if (!last || last.answer === undefined) {
    steps.push({ text: `Jadi, jawabannya ${letter(d.answer)}.`, answer: d.answer })
  }
  return {
    id: `gen-${d.topic}-${d.seed}`,
    subtes: 'tiu',
    topic: d.topic,
    stem: d.stem,
    stemFigures: d.stemFigures,
    figureLayout: d.figureLayout,
    options: d.options,
    optionFigures: d.optionFigures,
    answer: d.answer,
    explanation: steps.map((s) => s.text),
    steps,
    trickIds: d.trickIds,
    source: 'generator',
    seed: d.seed,
  }
}

/** Indices of options whose last digit differs from the correct value's last digit. */
export function unitDigitEliminations(options: string[], answer: number): number[] {
  const digit = (s: string) => s.replace(/[^0-9]/g, '').slice(-1)
  const target = digit(options[answer])
  return options.map((o, i) => (i !== answer && digit(o) !== target ? i : -1)).filter((i) => i >= 0)
}

export function gcd(a: number, b: number): number {
  a = Math.abs(a)
  b = Math.abs(b)
  while (b) [a, b] = [b, a % b]
  return a
}

export function lcm(a: number, b: number): number {
  return (a / gcd(a, b)) * b
}
