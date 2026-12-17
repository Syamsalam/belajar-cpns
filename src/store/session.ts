import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { AnswerValue, Question, TryoutMode, TryoutResult } from '../lib/types'
import { computeResult } from '../tryout/result'
import { useHistory } from './history'
import { useProgress } from './progress'

export interface ActiveSession {
  id: string
  mode: TryoutMode
  paket: number
  questions: Question[]
  answers: AnswerValue[]
  flags: boolean[]
  current: number
  startedAt: number
  /** Absolute end time, so the countdown survives reloads and sleeping tabs. */
  endsAt: number
  durationSec: number
}

interface SessionStore {
  session: ActiveSession | null
  start: (s: { mode: TryoutMode; paket: number; questions: Question[]; durationSec: number; now?: number }) => void
  select: (index: number, value: AnswerValue) => void
  toggleFlag: (index: number) => void
  go: (index: number) => void
  clear: () => void
}

export const useSession = create<SessionStore>()(
  persist(
    (set) => ({
      session: null,
      start: ({ mode, paket, questions, durationSec, now = Date.now() }) =>
        set({
          session: {
            id: `to-${now.toString(36)}-${Math.floor(Math.random() * 1e6).toString(36)}`,
            mode,
            paket,
            questions,
            answers: questions.map(() => null),
            flags: questions.map(() => false),
            current: 0,
            startedAt: now,
            endsAt: now + durationSec * 1000,
            durationSec,
          },
        }),
      select: (index, value) =>
        set((st) => {
          if (!st.session) return st
          const answers = st.session.answers.slice()
          answers[index] = value
          return { session: { ...st.session, answers } }
        }),
      toggleFlag: (index) =>
        set((st) => {
          if (!st.session) return st
          const flags = st.session.flags.slice()
          flags[index] = !flags[index]
          return { session: { ...st.session, flags } }
        }),
      go: (index) =>
        set((st) => {
          if (!st.session) return st
          const current = Math.max(0, Math.min(st.session.questions.length - 1, index))
          return { session: { ...st.session, current } }
        }),
      clear: () => set({ session: null }),
    }),
    { name: 'cpns-session', version: 1 },
  ),
)

/** Scores the active session, saves it to history, and clears it. Returns the result. */
export function finishSession(autoSubmitted: boolean, now = Date.now()): TryoutResult | null {
  const s = useSession.getState().session
  if (!s) return null
  const result = computeResult({
    id: s.id,
    mode: s.mode,
    paket: s.paket,
    questions: s.questions,
    answers: s.answers,
    flags: s.flags,
    startedAt: s.startedAt,
    finishedAt: Math.min(now, s.endsAt),
    durationSec: s.durationSec,
    autoSubmitted,
  })
  useHistory.getState().add(result)
  useProgress.getState().markSeen(s.questions.filter((q) => q.source === 'bank').map((q) => q.id))
  useSession.getState().clear()
  return result
}
