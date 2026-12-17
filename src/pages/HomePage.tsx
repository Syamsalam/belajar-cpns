import { Link } from 'react-router'
import { ArrowRight, BookOpen, CheckCircle2, Clock, Lightbulb, ListChecks, Timer, XCircle } from 'lucide-react'
import { SKD, SUBTES, SUBTES_ORDER, modeLabel } from '../lib/constants'
import { ACCENT, cn } from '../lib/style'
import { formatDate } from '../lib/format'
import { modulesOf } from '../content/meta'
import { useHistory } from '../store/history'
import { moduleDone, useProgress } from '../store/progress'
import { Badge, Card, ProgressBar } from '../components/ui'

export default function HomePage() {
  const results = useHistory((s) => s.results)
  const modules = useProgress((s) => s.modules)
  const last = results[results.length - 1]

  return (
    <div className="space-y-10">
      <section className="overflow-hidden rounded-3xl bg-gradient-to-br from-blue-700 via-blue-600 to-indigo-600 p-6 text-white shadow-lg sm:p-10">
        <p className="text-sm font-semibold uppercase tracking-widest text-blue-100">Persiapan SKD CPNS</p>
        <h1 className="mt-2 max-w-2xl text-3xl font-extrabold leading-tight sm:text-4xl">Kuasai trik cepat TWK, TIU, dan TKP — lalu uji dengan tryout gaya CAT BKN.</h1>
        <p className="mt-3 max-w-2xl text-blue-100">
          Setiap topik berisi tips, contoh soal, penerapan langkah demi langkah, dan latihan dengan umpan balik langsung.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <Link to="/belajar" className="inline-flex items-center gap-2 rounded-xl bg-white px-5 py-2.5 font-semibold text-blue-700 hover:bg-blue-50">
            <BookOpen className="h-4 w-4" /> Mulai belajar
          </Link>
          <Link to="/tryout" className="inline-flex items-center gap-2 rounded-xl bg-blue-900/40 px-5 py-2.5 font-semibold text-white ring-1 ring-white/40 hover:bg-blue-900/60">
            <Timer className="h-4 w-4" /> Tryout SKD
          </Link>
        </div>
        <div className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-sm text-blue-100">
          <span className="flex items-center gap-1.5">
            <ListChecks className="h-4 w-4" /> {SKD.questions} soal
          </span>
          <span className="flex items-center gap-1.5">
            <Clock className="h-4 w-4" /> {SKD.minutes} menit
          </span>
          <span>Ambang batas: TWK {SUBTES.twk.passingGrade} · TIU {SUBTES.tiu.passingGrade} · TKP {SUBTES.tkp.passingGrade}</span>
        </div>
      </section>

      <section>
        <h2 className="mb-4 text-xl font-bold">Belajar per subtes</h2>
        <div className="grid gap-4 md:grid-cols-3">
          {SUBTES_ORDER.map((id) => {
            const s = SUBTES[id]
            const mods = modulesOf(id)
            const done = mods.filter((m) => moduleDone(modules[m.id])).length
            return (
              <Link key={id} to={`/belajar/${id}`} className="group">
                <Card className={cn('h-full p-5 transition-shadow group-hover:shadow-md', ACCENT[id].border)}>
                  <Badge className={ACCENT[id].badge}>{s.short}</Badge>
                  <h3 className="mt-2 text-lg font-bold">{s.name}</h3>
                  <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
                    {s.questions} soal · ambang batas {s.passingGrade} dari {s.max} · {s.scoring}
                  </p>
                  <div className="mt-4 flex items-center gap-3">
                    <ProgressBar value={done / mods.length} barClass={ACCENT[id].bar} label={`Progres ${s.short}`} />
                    <span className="shrink-0 text-xs text-slate-500">
                      {done}/{mods.length} modul
                    </span>
                  </div>
                  <span className={cn('mt-4 inline-flex items-center gap-1 text-sm font-semibold', ACCENT[id].text)}>
                    Buka modul <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                  </span>
                </Card>
              </Link>
            )
          })}
        </div>
      </section>

      <section className="grid gap-4 md:grid-cols-2">
        <Card className="p-5">
          <h2 className="font-bold">Tryout terakhir</h2>
          {last ? (
            <div className="mt-3">
              <p className="text-sm text-slate-500">
                {modeLabel(last.mode)} · {last.paket ? `Paket ${last.paket}` : 'Acak'} · {formatDate(last.finishedAt)}
              </p>
              <p className="mt-1 text-3xl font-extrabold">
                {last.total}
                <span className="text-base font-medium text-slate-500"> / {last.totalMax}</span>
              </p>
              <p className={cn('mt-1 flex items-center gap-1.5 text-sm font-semibold', last.passed ? 'text-emerald-600' : 'text-rose-600')}>
                {last.passed ? <CheckCircle2 className="h-4 w-4" /> : <XCircle className="h-4 w-4" />}
                {last.passed ? 'Memenuhi ambang batas' : 'Belum memenuhi ambang batas'}
              </p>
              <Link to={`/hasil/${last.id}`} className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-blue-700 dark:text-blue-300">
                Lihat analisis <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          ) : (
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
              Belum ada tryout. <Link to="/tryout" className="font-semibold text-blue-700 underline dark:text-blue-300">Coba tryout pertamamu</Link> untuk melihat posisi awal.
            </p>
          )}
        </Card>
        <Card className="p-5">
          <h2 className="flex items-center gap-2 font-bold">
            <Lightbulb className="h-5 w-5 text-amber-500" /> Strategi SKD
          </h2>
          <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
            Urutan mengerjakan, pembagian waktu 100 menit, teknik tiga putaran, dan kenapa jawaban tidak boleh kosong.
          </p>
          <Link to="/strategi" className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-blue-700 dark:text-blue-300">
            Baca strategi <ArrowRight className="h-4 w-4" />
          </Link>
        </Card>
      </section>
    </div>
  )
}
