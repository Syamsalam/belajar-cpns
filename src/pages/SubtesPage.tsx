import { use } from 'react'
import { Link, useParams } from 'react-router'
import { ArrowRight, ChevronRight } from 'lucide-react'
import { SUBTES } from '../lib/constants'
import type { SubtesId } from '../lib/types'
import { ACCENT, cn } from '../lib/style'
import { modulesOf } from '../content/meta'
import { loadSubtes } from '../content'
import { moduleCompletion, useProgress } from '../store/progress'
import { Badge, Card, ProgressBar } from '../components/ui'
import NotFoundPage from './NotFoundPage'

const isSubtes = (s: string | undefined): s is SubtesId => s === 'twk' || s === 'tiu' || s === 'tkp'

export default function SubtesPage() {
  const { subtes } = useParams()
  if (!isSubtes(subtes)) return <NotFoundPage />
  return <SubtesView subtes={subtes} />
}

function SubtesView({ subtes }: { subtes: SubtesId }) {
  const content = use(loadSubtes(subtes))
  const progress = useProgress((s) => s.modules)
  const meta = SUBTES[subtes]
  const mods = modulesOf(subtes)
  const groups = [...new Set(mods.map((m) => m.group))]

  return (
    <div className="space-y-6">
      <nav className="flex items-center gap-1 text-sm text-slate-500" aria-label="Breadcrumb">
        <Link to="/belajar" className="hover:underline">
          Belajar
        </Link>
        <ChevronRight className="h-4 w-4" /> <span>{meta.short}</span>
      </nav>
      <header className={cn('rounded-2xl border p-5 sm:p-6', ACCENT[subtes].border, ACCENT[subtes].soft)}>
        <Badge className={ACCENT[subtes].badge}>{meta.short}</Badge>
        <h1 className="mt-2 text-2xl font-extrabold tracking-tight sm:text-3xl">{meta.name}</h1>
        <dl className="mt-3 grid grid-cols-2 gap-3 text-sm sm:grid-cols-4">
          <div>
            <dt className="text-slate-500">Jumlah soal</dt>
            <dd className="font-semibold">{meta.questions}</dd>
          </div>
          <div>
            <dt className="text-slate-500">Nilai maksimal</dt>
            <dd className="font-semibold">{meta.max}</dd>
          </div>
          <div>
            <dt className="text-slate-500">Ambang batas</dt>
            <dd className="font-semibold">{meta.passingGrade}</dd>
          </div>
          <div>
            <dt className="text-slate-500">Penilaian</dt>
            <dd className="font-semibold">{meta.scoring}</dd>
          </div>
        </dl>
      </header>

      {groups.map((g) => (
        <section key={g}>
          <h2 className="mb-3 text-sm font-bold uppercase tracking-wide text-slate-500">{g}</h2>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {mods
              .filter((m) => m.group === g)
              .map((m) => {
                const exCount = content.modules.find((x) => x.id === m.id)?.examples.length ?? 2
                const done = moduleCompletion(progress[m.id], exCount)
                return (
                  <Link key={m.id} to={`/belajar/${subtes}/${m.id}`} className="group">
                    <Card className="flex h-full flex-col p-4 transition-shadow group-hover:shadow-md">
                      <h3 className="font-semibold">{m.title}</h3>
                      <p className="mt-1 flex-1 text-sm text-slate-600 dark:text-slate-400">{m.summary}</p>
                      <div className="mt-3 flex items-center gap-2">
                        <ProgressBar value={done} barClass={ACCENT[subtes].bar} label={`Progres ${m.title}`} />
                        <span className="w-9 shrink-0 text-right text-xs text-slate-500">{Math.round(done * 100)}%</span>
                      </div>
                      <span className={cn('mt-3 inline-flex items-center gap-1 text-sm font-semibold', ACCENT[subtes].text)}>
                        {done > 0 ? 'Lanjutkan' : 'Mulai'} <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                      </span>
                    </Card>
                  </Link>
                )
              })}
          </div>
        </section>
      ))}
    </div>
  )
}
