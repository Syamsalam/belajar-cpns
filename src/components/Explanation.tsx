import type { Question } from '../lib/types'
import type { TrickTitles } from '../lib/tricks'
import { TrickChip } from './TrickChip'

/** Pembahasan: numbered steps (generated questions carry trick references per step). */
export function Explanation({ q, titles }: { q: Question; titles?: TrickTitles }) {
  const items = q.steps ?? q.explanation.map((text) => ({ text, trickId: undefined as string | undefined }))
  if (items.length === 0) return null
  return (
    <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-800/40">
      <h4 className="mb-2 text-sm font-bold uppercase tracking-wide text-slate-500">Pembahasan</h4>
      <ol className="space-y-2">
        {items.map((s, i) => (
          <li key={i} className="flex gap-2 text-[15px] leading-relaxed">
            <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-slate-300 text-[11px] font-bold text-slate-800 dark:bg-slate-700 dark:text-slate-100">
              {i + 1}
            </span>
            <span className="min-w-0 flex-1">
              {s.text} {s.trickId && <TrickChip id={s.trickId} titles={titles} />}
            </span>
          </li>
        ))}
      </ol>
      {q.subtes === 'tkp' && (
        <p className="mt-3 text-xs text-slate-500">Skor TKP mengikuti pola penilaian umum (Pola 5 Poin), bukan kunci resmi BKN.</p>
      )}
    </div>
  )
}
