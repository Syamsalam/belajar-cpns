import { use, useEffect, useMemo } from 'react'
import { Link, useParams, useSearchParams } from 'react-router'
import { AlertTriangle, ChevronLeft, ChevronRight, Dumbbell, GraduationCap, Lightbulb, PlayCircle } from 'lucide-react'
import { SUBTES } from '../lib/constants'
import type { ModuleId, SubtesId, TopicId } from '../lib/types'
import { ACCENT, cn } from '../lib/style'
import { trickTitles } from '../lib/tricks'
import { MODULE_BY_ID, modulesOf } from '../content/meta'
import { exampleQuestion, findModule, loadSubtes } from '../content'
import { PDF_LINKS } from '../content/general/pdfs'
import type { Trick } from '../content/types'
import { moduleCompletion, useProgress } from '../store/progress'
import { Badge, Card, ProgressBar, SectionTitle } from '../components/ui'
import { WorkedExampleCard } from '../components/WorkedExample'
import { PracticeSession } from '../components/PracticeSession'
import { PdfList, VideoList } from '../components/Resources'
import NotFoundPage from './NotFoundPage'

export default function ModulePage() {
  const { subtes, moduleId } = useParams()
  const meta = moduleId ? MODULE_BY_ID[moduleId as ModuleId] : undefined
  if (!meta || meta.subtes !== subtes) return <NotFoundPage />
  return <ModuleView subtes={meta.subtes} moduleId={meta.id} />
}

function TrickCard({ trick, highlighted }: { trick: Trick; highlighted: boolean }) {
  const slug = trick.id.split(':')[1]
  return (
    <Card className={cn('scroll-mt-28 p-5', highlighted && 'flash ring-2 ring-blue-500')}>
      <div id={`trik-${slug}`} className="scroll-mt-28" />
      <h3 className="flex items-start gap-2 font-bold">
        <Lightbulb className="mt-0.5 h-5 w-5 shrink-0 text-amber-500" aria-hidden />
        {trick.title}
      </h3>
      <p className="mt-2 text-[15px] leading-relaxed text-slate-700 dark:text-slate-300">{trick.summary}</p>
      {trick.points && (
        <ul className="mt-3 list-disc space-y-1 pl-5 text-sm text-slate-700 dark:text-slate-300">
          {trick.points.map((p, i) => (
            <li key={i}>{p}</li>
          ))}
        </ul>
      )}
      {trick.formula && <pre className="mt-3 overflow-x-auto whitespace-pre-wrap rounded-lg bg-slate-900 px-3 py-2 font-mono text-sm text-emerald-300">{trick.formula}</pre>}
      {trick.example && (
        <p className="mt-3 rounded-lg bg-blue-50 px-3 py-2 text-sm text-blue-900 dark:bg-blue-950/40 dark:text-blue-100">
          <strong>Contoh:</strong> {trick.example}
        </p>
      )}
      {trick.pitfall && (
        <p className="mt-2 flex gap-2 rounded-lg bg-amber-50 px-3 py-2 text-sm text-amber-900 dark:bg-amber-950/40 dark:text-amber-100">
          <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden />
          <span>
            <strong>Jebakan:</strong> {trick.pitfall}
          </span>
        </p>
      )}
    </Card>
  )
}

function ModuleView({ subtes, moduleId }: { subtes: SubtesId; moduleId: ModuleId }) {
  const content = use(loadSubtes(subtes))
  const meta = MODULE_BY_ID[moduleId]
  const mod = findModule(content, moduleId)
  const [params] = useSearchParams()
  const focus = params.get('trik')
  const progress = useProgress((s) => s.modules[moduleId])
  const markExample = useProgress((s) => s.markExample)
  const titles = useMemo(() => trickTitles(content), [content])
  const topic: TopicId = (meta.practiceTopics.includes(moduleId as TopicId) ? moduleId : meta.practiceTopics[0]) as TopicId

  useEffect(() => {
    if (!focus) return
    const t = setTimeout(() => document.getElementById(`trik-${focus}`)?.scrollIntoView({ behavior: 'smooth', block: 'center' }), 50)
    return () => clearTimeout(t)
  }, [focus, moduleId])

  const siblings = modulesOf(subtes)
  const pos = siblings.findIndex((m) => m.id === moduleId)
  const prev = siblings[pos - 1]
  const next = siblings[pos + 1]

  if (!mod) {
    return (
      <Card className="p-6">
        <h1 className="text-xl font-bold">{meta.title}</h1>
        <p className="mt-2 text-slate-600 dark:text-slate-400">Materi modul ini sedang disiapkan.</p>
      </Card>
    )
  }

  const completion = moduleCompletion(progress, mod.examples.length)
  const sections = [
    { id: 'trik', label: 'Tips & trik', icon: Lightbulb },
    { id: 'contoh', label: 'Contoh & penerapan', icon: GraduationCap },
    { id: 'latihan', label: 'Latihan', icon: Dumbbell },
    { id: 'sumber', label: 'Video & PDF', icon: PlayCircle },
  ]

  return (
    <div className="space-y-8">
      <nav className="flex flex-wrap items-center gap-1 text-sm text-slate-500" aria-label="Breadcrumb">
        <Link to="/belajar" className="hover:underline">
          Belajar
        </Link>
        <ChevronRight className="h-4 w-4" />
        <Link to={`/belajar/${subtes}`} className="hover:underline">
          {SUBTES[subtes].short}
        </Link>
        <ChevronRight className="h-4 w-4" /> <span>{meta.title}</span>
      </nav>

      <header className={cn('rounded-2xl border p-5 sm:p-6', ACCENT[subtes].border, ACCENT[subtes].soft)}>
        <div className="flex flex-wrap items-center gap-2">
          <Badge className={ACCENT[subtes].badge}>{SUBTES[subtes].short}</Badge>
          <Badge className="bg-white/70 text-slate-700 dark:bg-slate-900/70 dark:text-slate-300">{meta.group}</Badge>
        </div>
        <h1 className="mt-2 text-2xl font-extrabold tracking-tight sm:text-3xl">{meta.title}</h1>
        <p className="mt-1 text-slate-700 dark:text-slate-300">{meta.summary}</p>
        <div className="mt-4 flex max-w-sm items-center gap-3">
          <ProgressBar value={completion} barClass={ACCENT[subtes].bar} label="Progres modul" />
          <span className="shrink-0 text-xs text-slate-600 dark:text-slate-400">{Math.round(completion * 100)}% selesai</span>
        </div>
      </header>

      <nav className="sticky top-[57px] z-30 -mx-4 flex gap-2 overflow-x-auto border-b border-slate-200 bg-slate-50/95 px-4 py-2 backdrop-blur dark:border-slate-800 dark:bg-slate-950/95" aria-label="Bagian modul">
        {sections.map(({ id, label, icon: Icon }, i) => (
          <button
            key={id}
            type="button"
            onClick={() => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })}
            className="flex shrink-0 items-center gap-1.5 rounded-full border border-slate-300 bg-white px-3 py-1 text-sm hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-900 dark:hover:bg-slate-800"
          >
            <span className="font-bold text-slate-400">{i + 1}</span>
            <Icon className="h-4 w-4" aria-hidden /> {label}
          </button>
        ))}
      </nav>

      <section>
        <SectionTitle id="trik" sub="Pahami idenya dulu — setiap trik dipakai lagi di contoh, latihan, dan pembahasan tryout.">
          1. Tips & trik cepat
        </SectionTitle>
        <div className="mb-5 space-y-3 text-[15px] leading-relaxed text-slate-700 dark:text-slate-300">
          {mod.intro.map((p, i) => (
            <p key={i}>{p}</p>
          ))}
        </div>
        <div className="grid gap-4 md:grid-cols-2">
          {mod.tricks.map((t) => (
            <TrickCard key={t.id} trick={t} highlighted={focus === t.id.split(':')[1]} />
          ))}
        </div>
      </section>

      <section>
        <SectionTitle id="contoh" sub="Coba jawab sendiri, lalu buka penerapan trik langkah demi langkah.">
          2. Contoh soal & penerapan
        </SectionTitle>
        <div className="space-y-5">
          {mod.examples.map((ex, i) => {
            const q = exampleQuestion(ex, subtes, topic)
            if (!q) return null
            return <WorkedExampleCard key={ex.id} index={i} title={ex.title} q={q} takeaway={ex.takeaway} titles={titles} onDone={() => markExample(moduleId, ex.id)} />
          })}
        </div>
      </section>

      <section>
        <SectionTitle id="latihan" sub="Soal berganti setiap putaran. Pembahasan muncul langsung setelah kamu menjawab.">
          3. Latihan mandiri
        </SectionTitle>
        <PracticeSession key={moduleId} moduleId={moduleId} topics={meta.practiceTopics} content={content} titles={titles} />
      </section>

      <section>
        <SectionTitle id="sumber">4. Video & latihan tambahan</SectionTitle>
        <div className="space-y-6">
          {mod.videos && mod.videos.length > 0 ? <VideoList videos={mod.videos} /> : <p className="text-sm text-slate-500">Belum ada video untuk modul ini.</p>}
          <PdfList links={PDF_LINKS[moduleId] ?? []} />
        </div>
      </section>

      <nav className="flex flex-wrap justify-between gap-3 border-t border-slate-200 pt-6 dark:border-slate-800" aria-label="Modul lain">
        {prev ? (
          <Link to={`/belajar/${subtes}/${prev.id}`} className="inline-flex items-center gap-1 text-sm font-semibold text-blue-700 dark:text-blue-300">
            <ChevronLeft className="h-4 w-4" /> {prev.title}
          </Link>
        ) : (
          <span />
        )}
        {next && (
          <Link to={`/belajar/${subtes}/${next.id}`} className="inline-flex items-center gap-1 text-sm font-semibold text-blue-700 dark:text-blue-300">
            {next.title} <ChevronRight className="h-4 w-4" />
          </Link>
        )}
      </nav>
    </div>
  )
}
