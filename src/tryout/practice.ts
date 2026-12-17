import type { Question, TopicId } from '../lib/types'
import { createRng, randomSeed } from '../lib/rng'
import { generate, isGeneratedTopic } from '../generators'
import { bankByTopic } from '../content'
import type { SubtesContent } from '../content/types'

export const PRACTICE_ROUND = 5

/** One practice round: topics spread evenly, least-seen bank questions first, fresh generated ones. */
export function makeRound(topics: TopicId[], content: SubtesContent, seen: Record<string, number>, n = PRACTICE_ROUND, seed = randomSeed()): Question[] {
  const rng = createRng(seed)
  const order = rng.shuffle(Array.from({ length: n }, (_, k) => topics[k % topics.length]))
  const used = new Set<string>()
  const out: Question[] = []
  for (const topic of order) {
    if (isGeneratedTopic(topic)) {
      out.push(generate(topic, rng.int(1, 2 ** 30)))
      continue
    }
    const pool = rng.shuffle(bankByTopic(content, topic).filter((q) => !used.has(q.id)))
    pool.sort((a, b) => (seen[a.id] ?? 0) - (seen[b.id] ?? 0))
    if (pool[0]) {
      used.add(pool[0].id)
      out.push(pool[0])
    }
  }
  return out
}
