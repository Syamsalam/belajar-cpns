import { Link } from 'react-router'
import { Lightbulb } from 'lucide-react'
import { MODULE_BY_ID, parseTrickId } from '../content/meta'
import { TRICK_REGISTRY } from '../content/trickIds'
import type { TrickTitles } from '../lib/tricks'

function humanize(slug: string): string {
  const s = slug.replace(/-/g, ' ')
  return s.charAt(0).toUpperCase() + s.slice(1)
}

export function TrickChip({ id, titles }: { id: string; titles?: TrickTitles }) {
  const { moduleId, slug } = parseTrickId(id)
  const meta = MODULE_BY_ID[moduleId]
  if (!meta) return null
  const title = titles?.get(id) ?? humanize(slug)
  return (
    <Link
      to={`/belajar/${meta.subtes}/${moduleId}?trik=${slug}`}
      title={TRICK_REGISTRY[moduleId]?.[slug] ?? title}
      className="inline-flex items-center gap-1 rounded-full border border-blue-200 bg-blue-50 px-2.5 py-0.5 text-xs font-medium text-blue-800 hover:bg-blue-100 dark:border-blue-900 dark:bg-blue-950/50 dark:text-blue-200 dark:hover:bg-blue-900/60"
    >
      <Lightbulb className="h-3 w-3" aria-hidden />
      {title}
    </Link>
  )
}

export function TrickChips({ ids, titles }: { ids: string[]; titles?: TrickTitles }) {
  const unique = [...new Set(ids)]
  if (unique.length === 0) return null
  return (
    <div className="flex flex-wrap items-center gap-1.5">
      <span className="text-xs font-semibold text-slate-500">Trik terkait:</span>
      {unique.map((id) => (
        <TrickChip key={id} id={id} titles={titles} />
      ))}
    </div>
  )
}
