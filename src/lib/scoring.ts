import { SUBTES } from './constants'
import type { AnswerValue, Question, SubtesId, SubtesScore, TopicId, TopicStat } from './types'

/** TWK/TIU: 5 for the right answer, 0 otherwise. TKP: the option's 1–5 score. Blank: 0. */
export function pointsFor(q: Question, a: AnswerValue): number {
  if (a === null || a === undefined) return 0
  if (q.subtes === 'tkp') return q.scores?.[a] ?? 0
  return a === q.answer ? 5 : 0
}

export function isCorrect(q: Question, a: AnswerValue): boolean {
  if (a === null || a === undefined) return false
  return q.subtes === 'tkp' ? q.scores?.[a] === 5 : a === q.answer
}

export function subtesScores(subtesList: SubtesId[], subtesOf: SubtesId[], points: number[], answers: AnswerValue[], correct: boolean[]): SubtesScore[] {
  return subtesList.map((s) => {
    const idx = subtesOf.map((x, i) => (x === s ? i : -1)).filter((i) => i >= 0)
    const score = idx.reduce((sum, i) => sum + points[i], 0)
    const meta = SUBTES[s]
    return {
      subtes: s,
      score,
      max: idx.length * 5,
      passingGrade: meta.passingGrade,
      passed: score >= meta.passingGrade,
      answered: idx.filter((i) => answers[i] !== null && answers[i] !== undefined).length,
      total: idx.length,
      correct: idx.filter((i) => correct[i]).length,
    }
  })
}

export function topicStats(topics: TopicId[], subtesOf: SubtesId[], points: number[]): TopicStat[] {
  const map = new Map<TopicId, TopicStat>()
  topics.forEach((t, i) => {
    const s = map.get(t) ?? { topic: t, subtes: subtesOf[i], total: 0, earned: 0, max: 0 }
    s.total += 1
    s.earned += points[i]
    s.max += 5
    map.set(t, s)
  })
  return [...map.values()]
}

/** Topics sorted from weakest to strongest (by share of points earned). */
export function weakestTopics(stats: TopicStat[], n = 3): TopicStat[] {
  return [...stats].sort((a, b) => a.earned / a.max - b.earned / b.max || b.total - a.total).slice(0, n)
}
