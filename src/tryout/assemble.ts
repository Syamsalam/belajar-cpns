import { BLUEPRINT, PAKET_COUNT, modeSubtes } from '../lib/constants'
import { createRng, hashSeed } from '../lib/rng'
import type { Question, SubtesId, TopicId, TryoutMode } from '../lib/types'
import { generate, isGeneratedTopic } from '../generators'
import { bankByTopic } from '../content'
import type { SubtesContent } from '../content/types'

export interface AssembleOptions {
  mode: TryoutMode
  /** 1–PAKET_COUNT for fixed packages; 0 for a random package. */
  paket: number
  /** Seed for random packages. */
  seed: number
  contents: Partial<Record<SubtesId, SubtesContent>>
  /** How often each bank question was seen; random packages prefer the least-seen ones. */
  seen?: Record<string, number>
}

/** Builds the question list in CAT order: TWK → TIU → TKP, topics in blueprint order. */
export function assembleTryout(o: AssembleOptions): Question[] {
  const out: Question[] = []
  for (const subtes of modeSubtes(o.mode)) {
    const content = o.contents[subtes]
    if (!content) throw new Error(`Konten ${subtes.toUpperCase()} belum dimuat`)
    for (const [topic, n] of Object.entries(BLUEPRINT[subtes]) as [TopicId, number][]) {
      out.push(...(isGeneratedTopic(topic) ? generated(topic, n, o) : pickBank(bankByTopic(content, topic), n, o, topic)))
    }
  }
  return out
}

function generated(topic: Parameters<typeof generate>[0], n: number, o: AssembleOptions): Question[] {
  const out: Question[] = []
  const stems = new Set<string>()
  for (let k = 0; out.length < n && k < n * 20; k++) {
    const seed = o.paket === 0 ? hashSeed(o.seed, topic, k) : hashSeed('paket', o.paket, topic, k)
    const q = generate(topic, seed)
    // Figural questions share stems and A–E labels, so their figures must be part of the key.
    const key = q.stem + q.options.join('|') + JSON.stringify(q.stemFigures ?? null) + JSON.stringify(q.optionFigures ?? null)
    if (stems.has(key)) continue
    stems.add(key)
    out.push(q)
  }
  return out
}

function pickBank(pool: Question[], n: number, o: AssembleOptions, topic: TopicId): Question[] {
  if (pool.length === 0) return []
  const sorted = [...pool].sort((a, b) => a.id.localeCompare(b.id))
  if (o.paket > 0) {
    // A fixed shuffle split into PAKET_COUNT interleaved slices → packages never overlap
    // as long as the bank holds at least PAKET_COUNT × n questions.
    const order = createRng(hashSeed('partisi', topic)).shuffle(sorted)
    const mine = order.filter((_, i) => i % PAKET_COUNT === (o.paket - 1) % PAKET_COUNT)
    const rest = order.filter((_, i) => i % PAKET_COUNT !== (o.paket - 1) % PAKET_COUNT)
    return [...mine, ...rest].slice(0, n)
  }
  const seen = o.seen ?? {}
  const shuffled = createRng(hashSeed(o.seed, 'bank', topic)).shuffle(sorted)
  // Stable sort keeps the random order among questions seen equally often.
  return shuffled.sort((a, b) => (seen[a.id] ?? 0) - (seen[b.id] ?? 0)).slice(0, n)
}
