import type { Question, QuestionRef, SubtesId, TopicId } from '../lib/types'
import { generate, isGeneratedTopic } from '../generators'
import type { BankMcq, BankTkp, ExampleMcq, ExampleTkp, ModuleContent, SubtesContent, WorkedExample } from './types'
import { MODULE_BY_ID } from './meta'

const LOADERS: Record<SubtesId, () => Promise<{ default: SubtesContent }>> = {
  twk: () => import('./twk'),
  tiu: () => import('./tiu'),
  tkp: () => import('./tkp'),
}

const cache = new Map<SubtesId, Promise<SubtesContent>>()

/** Lazily loads one subtes' modules and bank (code-split per subtes). */
export function loadSubtes(subtes: SubtesId): Promise<SubtesContent> {
  if (!cache.has(subtes)) cache.set(subtes, LOADERS[subtes]().then((m) => m.default))
  return cache.get(subtes)!
}

export async function loadSubtesMany(list: SubtesId[]): Promise<Partial<Record<SubtesId, SubtesContent>>> {
  const entries = await Promise.all(list.map(async (s) => [s, await loadSubtes(s)] as const))
  return Object.fromEntries(entries)
}

const manyCache = new Map<string, Promise<Partial<Record<SubtesId, SubtesContent>>>>()

/** Stable (cached) promise for React's `use()`. */
export function loadSubtesManyCached(list: SubtesId[]): Promise<Partial<Record<SubtesId, SubtesContent>>> {
  const key = [...list].sort().join(',')
  if (!manyCache.has(key)) manyCache.set(key, loadSubtesMany(list))
  return manyCache.get(key)!
}

export function mcqToQuestion(b: BankMcq): Question {
  return {
    id: b.id,
    subtes: MODULE_BY_ID[b.topic].subtes,
    topic: b.topic,
    stem: b.stem,
    options: b.options,
    answer: b.answer,
    explanation: b.explanation,
    trickIds: b.trickIds,
    source: 'bank',
  }
}

export function tkpToQuestion(b: BankTkp): Question {
  return {
    id: b.id,
    subtes: 'tkp',
    topic: b.topic,
    stem: b.stem,
    options: b.options,
    scores: b.scores,
    optionNotes: b.optionNotes,
    explanation: b.explanation,
    trickIds: b.trickIds,
    source: 'bank',
  }
}

/** All bank questions of a subtes as runtime questions. */
export function bankQuestions(content: SubtesContent): Question[] {
  return [...content.mcq.map(mcqToQuestion), ...content.tkp.map(tkpToQuestion)]
}

export function bankByTopic(content: SubtesContent, topic: TopicId): Question[] {
  return bankQuestions(content).filter((q) => q.topic === topic)
}

export function refOf(q: Question): QuestionRef {
  if (q.source === 'generator' && isGeneratedTopic(q.topic)) return { kind: 'gen', topic: q.topic, seed: q.seed! }
  return { kind: 'bank', id: q.id }
}

/** Rebuilds questions from refs (bank ids are looked up, generated questions are regenerated). */
export function resolveRefs(refs: QuestionRef[], contents: Partial<Record<SubtesId, SubtesContent>>): (Question | null)[] {
  const byId = new Map<string, Question>()
  for (const c of Object.values(contents)) if (c) bankQuestions(c).forEach((q) => byId.set(q.id, q))
  return refs.map((r) => {
    if (r.kind === 'gen') return isGeneratedTopic(r.topic) ? generate(r.topic, r.seed) : null
    return byId.get(r.id) ?? null
  })
}

export function findModule(content: SubtesContent, id: string): ModuleContent | undefined {
  return content.modules.find((m) => m.id === id)
}

/** Turns a worked example into a renderable question (+ steps). */
export function exampleQuestion(ex: WorkedExample, subtes: SubtesId, topic: TopicId): Question | null {
  if (ex.generated) {
    if (!isGeneratedTopic(ex.generated.topic)) return null
    return generate(ex.generated.topic, ex.generated.seed)
  }
  if (!ex.question) return null
  const q: ExampleMcq | ExampleTkp = ex.question
  return {
    id: ex.id,
    subtes,
    topic,
    stem: q.stem,
    options: q.options,
    answer: q.kind === 'mcq' ? q.answer : undefined,
    scores: q.kind === 'tkp' ? q.scores : undefined,
    optionNotes: q.kind === 'tkp' ? q.optionNotes : undefined,
    explanation: (ex.steps ?? []).map((s) => s.text),
    steps: ex.steps,
    trickIds: (ex.steps ?? []).map((s) => s.trickId).filter((t): t is string => !!t),
    source: 'bank',
  }
}
