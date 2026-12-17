import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { TryoutResult } from '../lib/types'

const MAX_RESULTS = 60

interface HistoryStore {
  results: TryoutResult[]
  add: (r: TryoutResult) => void
  remove: (id: string) => void
  clear: () => void
  /** Merges results from an export file (deduplicated by id). Returns how many were added. */
  importMany: (rs: TryoutResult[]) => number
}

export function isTryoutResult(x: unknown): x is TryoutResult {
  if (!x || typeof x !== 'object') return false
  const r = x as Partial<TryoutResult>
  return (
    typeof r.id === 'string' &&
    typeof r.mode === 'string' &&
    Array.isArray(r.refs) &&
    Array.isArray(r.answers) &&
    Array.isArray(r.scores) &&
    typeof r.total === 'number' &&
    typeof r.finishedAt === 'number'
  )
}

const byDate = (a: TryoutResult, b: TryoutResult) => a.finishedAt - b.finishedAt

export const useHistory = create<HistoryStore>()(
  persist(
    (set, get) => ({
      results: [],
      add: (r) => set((st) => ({ results: [...st.results.filter((x) => x.id !== r.id), r].sort(byDate).slice(-MAX_RESULTS) })),
      remove: (id) => set((st) => ({ results: st.results.filter((r) => r.id !== id) })),
      clear: () => set({ results: [] }),
      importMany: (rs) => {
        const have = new Set(get().results.map((r) => r.id))
        const fresh = rs.filter((r) => isTryoutResult(r) && !have.has(r.id))
        set((st) => ({ results: [...st.results, ...fresh].sort(byDate).slice(-MAX_RESULTS) }))
        return fresh.length
      },
    }),
    { name: 'cpns-history', version: 1 },
  ),
)
