import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { ModuleId } from '../lib/types'

export interface ModuleProgress {
  /** Ids of worked examples whose penerapan was opened to the end. */
  examplesDone: string[]
  practiceAnswered: number
  practiceCorrect: number
  lastAt: number
}

interface ProgressStore {
  modules: Partial<Record<ModuleId, ModuleProgress>>
  /** How many times each bank question has been seen in tryouts/practice. */
  seen: Record<string, number>
  markExample: (moduleId: ModuleId, exampleId: string) => void
  recordPractice: (moduleId: ModuleId, correct: boolean, questionId?: string) => void
  markSeen: (ids: string[]) => void
  reset: () => void
}

const empty = (): ModuleProgress => ({ examplesDone: [], practiceAnswered: 0, practiceCorrect: 0, lastAt: 0 })

export const PRACTICE_TARGET = 5

export const useProgress = create<ProgressStore>()(
  persist(
    (set) => ({
      modules: {},
      seen: {},
      markExample: (moduleId, exampleId) =>
        set((st) => {
          const m = st.modules[moduleId] ?? empty()
          if (m.examplesDone.includes(exampleId)) return st
          return { modules: { ...st.modules, [moduleId]: { ...m, examplesDone: [...m.examplesDone, exampleId], lastAt: Date.now() } } }
        }),
      recordPractice: (moduleId, correct, questionId) =>
        set((st) => {
          const m = st.modules[moduleId] ?? empty()
          const seen = questionId ? { ...st.seen, [questionId]: (st.seen[questionId] ?? 0) + 1 } : st.seen
          return {
            seen,
            modules: {
              ...st.modules,
              [moduleId]: { ...m, practiceAnswered: m.practiceAnswered + 1, practiceCorrect: m.practiceCorrect + (correct ? 1 : 0), lastAt: Date.now() },
            },
          }
        }),
      markSeen: (ids) =>
        set((st) => {
          const seen = { ...st.seen }
          ids.forEach((id) => (seen[id] = (seen[id] ?? 0) + 1))
          return { seen }
        }),
      reset: () => set({ modules: {}, seen: {} }),
    }),
    { name: 'cpns-progress', version: 1 },
  ),
)

/** 0–1 completion of a module: examples opened + practice answered. */
export function moduleCompletion(p: ModuleProgress | undefined, exampleCount: number): number {
  if (!p) return 0
  const ex = exampleCount === 0 ? 1 : Math.min(1, p.examplesDone.length / exampleCount)
  const pr = Math.min(1, p.practiceAnswered / PRACTICE_TARGET)
  return (ex + pr) / 2
}

/** A module counts as done once at least two examples were walked through and a practice round answered. */
export function moduleDone(p: ModuleProgress | undefined): boolean {
  return !!p && p.examplesDone.length >= 2 && p.practiceAnswered >= PRACTICE_TARGET
}
