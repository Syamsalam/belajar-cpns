import { Suspense, use, useMemo, useState } from 'react'
import { Link, useParams } from 'react-router'
import { ArrowRight, CheckCircle2, ChevronDown, Clock, RotateCcw, Target, XCircle } from 'lucide-react'
import { SUBTES, modeLabel, modeSubtes } from '../lib/constants'
import { formatDate, formatDuration, letter, pct } from '../lib/format'
import { weakestTopics } from '../lib/scoring'
import { ACCENT, cn, SCORE_STYLE } from '../lib/style'
import { trickTitles } from '../lib/tricks'
import type { Question, SubtesId, TryoutResult } from '../lib/types'
import { MODULE_BY_ID, topicTitle } from '../content/meta'
import { loadSubtesManyCached, resolveRefs } from '../content'
import { useHistory } from '../store/history'
import { Badge, Card, ProgressBar, SectionTitle, Spinner } from '../components/ui'
import { QuestionView } from '../components/QuestionView'
import { Explanation } from '../components/Explanation'
import { TrickChips } from '../components/TrickChip'
import NotFoundPage from './NotFoundPage'

type Filter = 'semua' | 'salah' | 'ragu' | 'kosong'

export default function ResultPage() {
  const { id } = useParams()
  const result = useHistory((s) => s.results.find((r) => r.id === id))
  if (!result) return <NotFoundPage />
  return <ResultView r={result} />
}

function ResultView({ r }: { r: TryoutResult }) {
  const subtesList = modeSubtes(r.mode)
  const weakest = weakestTopics(r.topicStats, 3)
  const bySubtes = (s: SubtesId) => r.topicStats.filter((t) => t.subtes === s).sort((a, b) => a.earned / a.max - b.earned / b.max)

  return (
    <div className="space-y-8">
      <header className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-sm text-slate-500">
            {modeLabel(r.mode)} · {r.paket ? `Paket ${r.paket}` : 'Paket acak'} · {formatDate(r.finishedAt)}
          </p>
          <h1 className="mt-1 text-2xl font-extrabold tracking-tight sm:text-3xl">Hasil tryout</h1>
        </div>
        <div className="flex gap-2">
          <Link to="/tryout" className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-700">
            <RotateCcw className="h-4 w-4" /> Tryout lagi
          </Link>
          <Link to="/riwayat" className="inline-flex items-center gap-2 rounded-xl border border-slate-300 px-4 py-2 text-sm font-semibold hover:bg-white dark:border-slate-700 dark:hover:bg-slate-900">
            Riwayat
          </Link>
        </div>
      </header>

      <Card className={cn('p-5 sm:p-6', r.passed ? 'border-emerald-300 dark:border-emerald-800' : 'border-rose-300 dark:border-rose-900')}>
        <div className="flex flex-wrap items-center gap-6">
          <div>
            <p className="text-sm text-slate-500">Total nilai</p>
            <p className="text-5xl font-extrabold tabular-nums">
              {r.total}
              <span className="text-xl font-medium text-slate-400"> / {r.totalMax}</span>
            </p>
          </div>
          <div>
            <p className={cn('flex items-center gap-2 text-lg font-bold', r.passed ? 'text-emerald-600' : 'text-rose-600')}>
              {r.passed ? <CheckCircle2 className="h-6 w-6" /> : <XCircle className="h-6 w-6" />}
              {r.passed ? 'Memenuhi ambang batas' : 'Belum memenuhi ambang batas'}
            </p>
            <p className="mt-1 flex items-center gap-1.5 text-sm text-slate-500">
              <Clock className="h-4 w-4" /> Waktu terpakai {formatDuration(r.usedSec)} dari {formatDuration(r.durationSec)}
              {r.autoSubmitted && ' · selesai otomatis karena waktu habis'}
            </p>
          </div>
        </div>
        <div className="mt-6 grid gap-3 sm:grid-cols-3">
          {r.scores.map((s) => (
            <div key={s.subtes} className={cn('rounded-xl border p-4', ACCENT[s.subtes].border, ACCENT[s.subtes].soft)}>
              <div className="flex items-center justify-between">
                <Badge className={ACCENT[s.subtes].badge}>{SUBTES[s.subtes].short}</Badge>
                <span className={cn('text-xs font-bold', s.passed ? 'text-emerald-600' : 'text-rose-600')}>{s.passed ? 'LULUS' : 'TIDAK LULUS'}</span>
              </div>
              <p className="mt-2 text-3xl font-extrabold tabular-nums">
                {s.score}
                <span className="text-sm font-medium text-slate-500"> / {s.max}</span>
              </p>
              <ProgressBar value={s.score / s.max} className="mt-2" barClass={s.passed ? 'bg-emerald-500' : 'bg-rose-500'} label={`Nilai ${SUBTES[s.subtes].short}`} />
              <p className="mt-2 text-xs text-slate-600 dark:text-slate-400">
                Ambang batas {s.passingGrade}
                {s.passed ? '' : ` · kurang ${s.passingGrade - s.score} poin`} · {s.answered}/{s.total} dijawab
                {s.subtes === 'tkp' ? ` · ${s.correct} jawaban bernilai 5` : ` · ${s.correct} benar`}
              </p>
            </div>
          ))}
        </div>
      </Card>

      <section>
        <SectionTitle sub="Topik dengan persentase nilai terendah. Buka modulnya untuk mengulang trik dan latihan.">
          <span className="inline-flex items-center gap-2">
            <Target className="h-5 w-5 text-rose-500" /> Fokus belajar berikutnya
          </span>
        </SectionTitle>
        <div className="grid gap-3 sm:grid-cols-3">
          {weakest.map((t) => (
            <Link key={t.topic} to={`/belajar/${t.subtes}/${t.topic}`} className="group">
              <Card className="h-full p-4 transition-shadow group-hover:shadow-md">
                <Badge className={ACCENT[t.subtes].badge}>{SUBTES[t.subtes].short}</Badge>
                <p className="mt-2 font-semibold">{topicTitle(t.topic)}</p>
                <p className="text-sm text-slate-500">
                  {pct(t.earned, t.max)}% · {t.subtes === 'tkp' ? `rata-rata ${(t.earned / t.total).toFixed(1)} poin` : `${t.earned / 5}/${t.total} benar`}
                </p>
                <span className="mt-2 inline-flex items-center gap-1 text-sm font-semibold text-blue-700 dark:text-blue-300">
                  Pelajari modul <ArrowRight className="h-4 w-4" />
                </span>
              </Card>
            </Link>
          ))}
        </div>
      </section>

      <section>
        <SectionTitle>Analisis per topik</SectionTitle>
        <div className="grid gap-4 lg:grid-cols-3">
          {subtesList.map((s) => (
            <Card key={s} className="p-4">
              <p className={cn('mb-3 text-sm font-bold', ACCENT[s].text)}>{SUBTES[s].name}</p>
              <ul className="space-y-2.5">
                {bySubtes(s).map((t) => (
                  <li key={t.topic}>
                    <div className="flex items-center justify-between gap-2 text-sm">
                      <Link to={`/belajar/${s}/${t.topic}`} className="hover:underline">
                        {topicTitle(t.topic)}
                      </Link>
                      <span className="tabular-nums text-slate-500">{s === 'tkp' ? `${(t.earned / t.total).toFixed(1)}/5` : `${t.earned / 5}/${t.total}`}</span>
                    </div>
                    <ProgressBar value={t.earned / t.max} className="mt-1" barClass={t.earned / t.max >= 0.7 ? 'bg-emerald-500' : t.earned / t.max >= 0.5 ? 'bg-amber-400' : 'bg-rose-500'} label={topicTitle(t.topic)} />
                  </li>
                ))}
              </ul>
            </Card>
          ))}
        </div>
      </section>

      <Suspense fallback={<Spinner label="Memuat pembahasan…" />}>
        <Review r={r} />
      </Suspense>
    </div>
  )
}

function Review({ r }: { r: TryoutResult }) {
  const contents = use(loadSubtesManyCached(modeSubtes(r.mode)))
  const questions = useMemo(() => resolveRefs(r.refs, contents), [r, contents])
  const titles = useMemo(() => {
    const m = new Map<string, string>()
    Object.values(contents).forEach((c) => trickTitles(c).forEach((v, k) => m.set(k, v)))
    return m
  }, [contents])
  const [filter, setFilter] = useState<Filter>('semua')
  const [open, setOpen] = useState<number | null>(null)

  const status = (i: number) => {
    const a = r.answers[i]
    if (a === null || a === undefined) return 'kosong'
    return r.points[i] === 5 ? 'benar' : 'salah'
  }
  const visible = r.refs
    .map((_, i) => i)
    .filter((i) => filter === 'semua' || (filter === 'ragu' ? r.flags[i] : status(i) === filter))

  const FILTERS: { id: Filter; label: string; count: number }[] = [
    { id: 'semua', label: 'Semua', count: r.refs.length },
    { id: 'salah', label: 'Salah / belum 5', count: r.refs.filter((_, i) => status(i) === 'salah').length },
    { id: 'ragu', label: 'Ragu-ragu', count: r.flags.filter(Boolean).length },
    { id: 'kosong', label: 'Kosong', count: r.refs.filter((_, i) => status(i) === 'kosong').length },
  ]

  return (
    <section>
      <SectionTitle sub="Buka setiap soal untuk melihat jawabanmu, kunci/skor, pembahasan, dan trik yang dipakai.">Pembahasan</SectionTitle>
      <div className="mb-4 flex flex-wrap gap-2" role="tablist" aria-label="Saring soal">
        {FILTERS.map((f) => (
          <button
            key={f.id}
            type="button"
            role="tab"
            aria-selected={filter === f.id}
            onClick={() => setFilter(f.id)}
            className={cn(
              'rounded-full border px-3 py-1 text-sm font-medium',
              filter === f.id ? 'border-blue-600 bg-blue-600 text-white' : 'border-slate-300 bg-white hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:hover:bg-slate-800',
            )}
          >
            {f.label} ({f.count})
          </button>
        ))}
      </div>
      {visible.length === 0 && <p className="text-sm text-slate-500">Tidak ada soal pada kategori ini.</p>}
      <div className="space-y-2">
        {visible.map((i) => {
          const q = questions[i] as Question | null
          const st = status(i)
          const a = r.answers[i]
          const sub = q?.subtes ?? MODULE_BY_ID[r.topics[i]].subtes
          const isOpen = open === i
          return (
            <Card key={i} className="overflow-hidden">
              <button type="button" onClick={() => setOpen(isOpen ? null : i)} aria-expanded={isOpen} className="flex w-full items-center gap-3 px-4 py-3 text-left hover:bg-slate-50 dark:hover:bg-slate-800/50">
                <span className="w-8 shrink-0 text-sm font-bold tabular-nums">{i + 1}</span>
                <Badge className={ACCENT[sub].badge}>{SUBTES[sub].short}</Badge>
                <span className="min-w-0 flex-1 truncate text-sm text-slate-600 dark:text-slate-400">{topicTitle(r.topics[i])}</span>
                {r.flags[i] && <span className="text-xs font-semibold text-amber-600">ragu</span>}
                {sub === 'tkp' && a !== null ? (
                  <span className={cn('rounded-md px-2 py-0.5 text-xs font-bold', SCORE_STYLE[r.points[i]] ?? 'bg-slate-200')}>{r.points[i]} poin</span>
                ) : (
                  <span className={cn('text-xs font-bold', st === 'benar' ? 'text-emerald-600' : st === 'salah' ? 'text-rose-600' : 'text-slate-400')}>
                    {st === 'benar' ? 'Benar' : st === 'salah' ? 'Salah' : 'Kosong'}
                  </span>
                )}
                <ChevronDown className={cn('h-4 w-4 shrink-0 transition-transform', isOpen && 'rotate-180')} />
              </button>
              {isOpen && (
                <div className="space-y-4 border-t border-slate-200 p-4 dark:border-slate-800">
                  {q ? (
                    <>
                      <QuestionView q={q} selected={a} reveal showNotes />
                      <p className="text-sm">
                        Jawabanmu: <strong>{a === null || a === undefined ? 'kosong' : letter(a)}</strong>
                        {sub !== 'tkp' && q.answer !== undefined && (
                          <>
                            {' '}
                            · Kunci: <strong>{letter(q.answer)}</strong>
                          </>
                        )}
                      </p>
                      <Explanation q={q} titles={titles} />
                      <TrickChips ids={q.trickIds} titles={titles} />
                    </>
                  ) : (
                    <p className="text-sm text-slate-500">Soal ini sudah tidak tersedia di bank soal versi terbaru.</p>
                  )}
                </div>
              )}
            </Card>
          )
        })}
      </div>
    </section>
  )
}
