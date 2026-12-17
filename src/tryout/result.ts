import { modeSubtes } from '../lib/constants'
import { isCorrect, pointsFor, subtesScores, topicStats } from '../lib/scoring'
import type { AnswerValue, Question, TryoutMode, TryoutResult } from '../lib/types'
import { refOf } from '../content'

export interface FinishInput {
  id: string
  mode: TryoutMode
  paket: number
  questions: Question[]
  answers: AnswerValue[]
  flags: boolean[]
  startedAt: number
  finishedAt: number
  durationSec: number
  autoSubmitted: boolean
}

export function computeResult(i: FinishInput): TryoutResult {
  const points = i.questions.map((q, k) => pointsFor(q, i.answers[k] ?? null))
  const correct = i.questions.map((q, k) => isCorrect(q, i.answers[k] ?? null))
  const subtesOf = i.questions.map((q) => q.subtes)
  const topics = i.questions.map((q) => q.topic)
  const scores = subtesScores(modeSubtes(i.mode), subtesOf, points, i.answers, correct)
  const usedSec = Math.min(i.durationSec, Math.max(0, Math.round((i.finishedAt - i.startedAt) / 1000)))
  return {
    id: i.id,
    mode: i.mode,
    paket: i.paket,
    startedAt: i.startedAt,
    finishedAt: i.finishedAt,
    durationSec: i.durationSec,
    usedSec,
    autoSubmitted: i.autoSubmitted,
    refs: i.questions.map(refOf),
    topics,
    answers: i.answers.map((a) => a ?? null),
    flags: i.flags,
    points,
    scores,
    total: scores.reduce((s, x) => s + x.score, 0),
    totalMax: scores.reduce((s, x) => s + x.max, 0),
    passed: scores.every((s) => s.passed),
    topicStats: topicStats(topics, subtesOf, points),
  }
}
