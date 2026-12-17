import type { ModuleId, Step, TiuTopic, TkpTopic, TwkTopic } from '../lib/types'

/**
 * Authoring schema for the hand-written content.
 *
 * Rules (enforced by src/content/content.test.ts):
 * - Every trick id is `${moduleId}:${slug}` (slug = lowercase kebab-case).
 * - Bank questions always have exactly 5 options. Option order is fixed (never shuffled),
 *   so pembahasan may refer to options by letter (A–E).
 * - TKP `scores` is a permutation of 1..5 aligned with `options`, with one note per option.
 */

export interface Trick {
  id: string
  title: string
  /** 1–2 sentences: the core idea. */
  summary: string
  /** Steps / rules / formulas as short bullet points. */
  points?: string[]
  /** One highlighted formula or rule, shown in monospace. */
  formula?: string
  /** A tiny inline example. */
  example?: string
  /** A common trap this trick avoids. */
  pitfall?: string
}

export interface ExampleMcq {
  kind: 'mcq'
  stem: string
  options: string[]
  answer: number
}

export interface ExampleTkp {
  kind: 'tkp'
  stem: string
  options: string[]
  scores: number[]
  optionNotes: string[]
}

export interface WorkedExample {
  id: string
  title: string
  /** Hand-written question; omit when using `generated`. */
  question?: ExampleMcq | ExampleTkp
  /** Use a TIU generator output (with its own steps) as the example. */
  generated?: { topic: TiuTopic; seed: number }
  /** Step-by-step penerapan. Required with `question`. The last step should reveal the answer. */
  steps?: Step[]
  /** One-line lesson to remember. */
  takeaway?: string
}

export interface VideoLink {
  title: string
  channel: string
  url: string
}

export interface ModuleContent {
  id: ModuleId
  /** 1–3 short paragraphs: what is tested and the core concept. */
  intro: string[]
  tricks: Trick[]
  examples: WorkedExample[]
  videos?: VideoLink[]
}

export interface BankMcq {
  id: string
  topic: TwkTopic | 'analogi'
  stem: string
  options: string[]
  answer: number
  /** Pembahasan in 2–4 short steps. */
  explanation: string[]
  trickIds: string[]
}

export interface BankTkp {
  id: string
  topic: TkpTopic
  stem: string
  options: string[]
  scores: number[]
  /** Why each option gets its score, aligned with `options`. */
  optionNotes: string[]
  /** 1–3 short sentences: the dilemma and the principle that decides it. */
  explanation: string[]
  trickIds: string[]
}

export interface SubtesContent {
  modules: ModuleContent[]
  mcq: BankMcq[]
  tkp: BankTkp[]
}
