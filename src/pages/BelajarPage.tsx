import { Link } from 'react-router'
import { ArrowRight } from 'lucide-react'
import { SUBTES, SUBTES_ORDER } from '../lib/constants'
import { ACCENT, cn } from '../lib/style'
import { modulesOf } from '../content/meta'
import { moduleDone, useProgress } from '../store/progress'
import { Badge, Card } from '../components/ui'

export default function BelajarPage() {
  const progress = useProgress((s) => s.modules)
  return (
    <div className="space-y-6">
      <header>
        <h1 className="text-2xl font-extrabold tracking-tight sm:text-3xl">Belajar per subtes</h1>
        <p className="mt-2 text-slate-600 dark:text-slate-400">
          Mulai dari modul strategi, lalu kerjakan modul materi. Setiap modul: tips & trik → contoh soal → penerapan → latihan.
        </p>
      </header>
      <div className="grid gap-5 lg:grid-cols-3">
        {SUBTES_ORDER.map((id) => (
          <Card key={id} className={cn('p-5', ACCENT[id].border)}>
            <div className="flex items-center justify-between gap-2">
              <Badge className={ACCENT[id].badge}>{SUBTES[id].short}</Badge>
              <Link to={`/belajar/${id}`} className={cn('inline-flex items-center gap-1 text-sm font-semibold', ACCENT[id].text)}>
                Semua <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
            <h2 className="mt-2 text-lg font-bold">{SUBTES[id].name}</h2>
            <ul className="mt-3 divide-y divide-slate-100 dark:divide-slate-800">
              {modulesOf(id).map((m) => (
                <li key={m.id}>
                  <Link to={`/belajar/${id}/${m.id}`} className="flex items-center justify-between gap-2 py-2 text-sm hover:text-blue-700 dark:hover:text-blue-300">
                    <span>
                      <span className="mr-2 text-xs text-slate-400">{m.group}</span>
                      {m.title}
                    </span>
                    {moduleDone(progress[m.id]) && <span className="text-xs font-semibold text-emerald-600">✓ selesai</span>}
                  </Link>
                </li>
              ))}
            </ul>
          </Card>
        ))}
      </div>
    </div>
  )
}
