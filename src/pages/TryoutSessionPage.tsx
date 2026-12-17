import { useCallback, useEffect, useMemo, useState } from 'react'
import { Link, useNavigate } from 'react-router'
import { ChevronLeft, ChevronRight, Flag, Grid3x3, LogOut, Timer } from 'lucide-react'
import { SUBTES, SUBTES_ORDER, modeLabel } from '../lib/constants'
import { formatClock } from '../lib/format'
import { useNow } from '../lib/hooks'
import { ACCENT, cn } from '../lib/style'
import type { SubtesId } from '../lib/types'
import { finishSession, useSession, type ActiveSession } from '../store/session'
import { Badge, Button, Card } from '../components/ui'
import { Modal } from '../components/Modal'
import { QuestionView } from '../components/QuestionView'
import { ThemeToggle } from '../components/ThemeToggle'

export default function TryoutSessionPage() {
  const session = useSession((s) => s.session)
  if (!session) {
    return (
      <div className="mx-auto max-w-lg px-4 py-16">
        <Card className="p-6 text-center">
          <h1 className="text-xl font-bold">Tidak ada tryout yang sedang berjalan</h1>
          <p className="mt-2 text-slate-600 dark:text-slate-400">Mulai tryout baru dari halaman Tryout.</p>
          <Link to="/tryout" className="mt-4 inline-block rounded-xl bg-blue-600 px-4 py-2 font-semibold text-white hover:bg-blue-700">
            Ke halaman Tryout
          </Link>
        </Card>
      </div>
    )
  }
  return <CatScreen session={session} />
}

type Status = 'answered' | 'flagged' | 'empty'

function statusOf(s: ActiveSession, i: number): Status {
  if (s.flags[i]) return 'flagged'
  return s.answers[i] !== null && s.answers[i] !== undefined ? 'answered' : 'empty'
}

const CELL: Record<Status, string> = {
  answered: 'border-emerald-600 bg-emerald-500 text-white',
  flagged: 'border-amber-500 bg-amber-400 text-amber-950',
  empty: 'border-slate-300 bg-white text-slate-700 dark:border-slate-600 dark:bg-slate-900 dark:text-slate-200',
}

function NumberGrid({ s, onPick }: { s: ActiveSession; onPick: (i: number) => void }) {
  const groups = SUBTES_ORDER.map((sub) => ({ sub, idx: s.questions.map((q, i) => (q.subtes === sub ? i : -1)).filter((i) => i >= 0) })).filter((g) => g.idx.length > 0)
  return (
    <div className="space-y-4">
      {groups.map(({ sub, idx }) => (
        <div key={sub}>
          <p className={cn('mb-1.5 text-xs font-bold uppercase tracking-wide', ACCENT[sub].text)}>
            {SUBTES[sub].short} ({idx[0] + 1}–{idx[idx.length - 1] + 1})
          </p>
          <div className="grid grid-cols-8 gap-1.5 sm:grid-cols-10 lg:grid-cols-6 xl:grid-cols-8">
            {idx.map((i) => (
              <button
                key={i}
                type="button"
                onClick={() => onPick(i)}
                aria-label={`Soal ${i + 1}${statusOf(s, i) === 'answered' ? ', sudah dijawab' : statusOf(s, i) === 'flagged' ? ', ragu-ragu' : ', belum dijawab'}`}
                aria-current={i === s.current ? 'true' : undefined}
                className={cn('h-8 rounded-md border text-xs font-semibold', CELL[statusOf(s, i)], i === s.current && 'ring-2 ring-blue-600 ring-offset-1 dark:ring-offset-slate-900')}
              >
                {i + 1}
              </button>
            ))}
          </div>
        </div>
      ))}
      <div className="flex flex-wrap gap-3 text-xs text-slate-600 dark:text-slate-400">
        <span className="flex items-center gap-1">
          <span className="h-3 w-3 rounded-sm bg-emerald-500" /> Dijawab
        </span>
        <span className="flex items-center gap-1">
          <span className="h-3 w-3 rounded-sm bg-amber-400" /> Ragu-ragu
        </span>
        <span className="flex items-center gap-1">
          <span className="h-3 w-3 rounded-sm border border-slate-400 bg-white dark:bg-slate-900" /> Belum
        </span>
      </div>
    </div>
  )
}

function CatScreen({ session: s }: { session: ActiveSession }) {
  const navigate = useNavigate()
  const { select, toggleFlag, go } = useSession.getState()
  const now = useNow(500)
  const remaining = Math.max(0, Math.ceil((s.endsAt - now) / 1000))
  const [confirmOpen, setConfirmOpen] = useState(false)
  const [gridOpen, setGridOpen] = useState(false)

  const finish = useCallback(
    (auto: boolean) => {
      const r = finishSession(auto)
      if (r) navigate(`/hasil/${r.id}`, { replace: true })
    },
    [navigate],
  )

  useEffect(() => {
    if (remaining <= 0) finish(true)
  }, [remaining, finish])

  const q = s.questions[s.current]
  const counts = useMemo(() => {
    const st = s.questions.map((_, i) => statusOf(s, i))
    return {
      answered: s.answers.filter((a) => a !== null && a !== undefined).length,
      flagged: st.filter((x) => x === 'flagged').length,
      empty: s.answers.filter((a) => a === null || a === undefined).length,
    }
  }, [s])

  const current = s.current
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (confirmOpen || gridOpen || e.ctrlKey || e.metaKey || e.altKey) return
      if ((e.target as HTMLElement)?.tagName === 'INPUT') return
      const k = e.key.toLowerCase()
      const opt = 'abcde'.indexOf(k) >= 0 ? 'abcde'.indexOf(k) : '12345'.indexOf(k)
      if (opt >= 0 && k.length === 1) select(current, opt)
      else if (e.key === 'ArrowRight') go(current + 1)
      else if (e.key === 'ArrowLeft') go(current - 1)
      else if (k === 'r') toggleFlag(current)
      else return
      e.preventDefault()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [current, confirmOpen, gridOpen, select, go, toggleFlag])

  const subtes: SubtesId = q.subtes
  const low = remaining < 300
  const last = s.current === s.questions.length - 1
  return (
    <div className="flex min-h-dvh flex-col">
      <header className="sticky top-0 z-40 border-b border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-950">
        <div className="mx-auto flex max-w-6xl items-center gap-2 px-4 py-2">
          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-bold">{modeLabel(s.mode)}</p>
            <p className="text-xs text-slate-500">{s.paket ? `Paket ${s.paket}` : 'Paket acak'}</p>
          </div>
          <div
            className={cn(
              'flex items-center gap-1.5 rounded-xl px-3 py-1.5 font-mono text-lg font-bold tabular-nums',
              low ? 'bg-rose-100 text-rose-700 dark:bg-rose-950/60 dark:text-rose-200' : 'bg-slate-100 dark:bg-slate-800',
              remaining < 60 && 'animate-pulse',
            )}
            role="timer"
            aria-label={`Sisa waktu ${formatClock(remaining)}`}
          >
            <Timer className="h-4 w-4" /> {formatClock(remaining)}
          </div>
          <ThemeToggle />
          <Button variant="danger" className="px-3" onClick={() => setConfirmOpen(true)} aria-label="Selesai mengerjakan">
            <LogOut className="h-4 w-4" /> <span className="hidden sm:inline">Selesai</span>
          </Button>
        </div>
      </header>

      <div className="mx-auto grid w-full max-w-6xl flex-1 gap-5 px-4 py-5 lg:grid-cols-[1fr_300px]">
        <main>
          <Card className="p-4 sm:p-6">
            <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
              <p className="font-bold">
                Soal nomor {s.current + 1} <span className="font-normal text-slate-500">dari {s.questions.length}</span>
              </p>
              <Badge className={ACCENT[subtes].badge}>{SUBTES[subtes].short}</Badge>
            </div>
            <QuestionView key={s.current} q={q} selected={s.answers[s.current]} onSelect={(i) => select(s.current, i)} large />
          </Card>
          <div className="mt-4 flex flex-wrap items-center justify-between gap-2">
            <Button variant="secondary" disabled={s.current === 0} onClick={() => go(s.current - 1)}>
              <ChevronLeft className="h-4 w-4" /> Sebelumnya
            </Button>
            <Button variant={s.flags[s.current] ? 'warning' : 'secondary'} onClick={() => toggleFlag(s.current)} aria-pressed={s.flags[s.current]}>
              <Flag className="h-4 w-4" /> Ragu-ragu
            </Button>
            {last ? (
              <Button onClick={() => setConfirmOpen(true)}>Selesai</Button>
            ) : (
              <Button onClick={() => go(s.current + 1)}>
                Selanjutnya <ChevronRight className="h-4 w-4" />
              </Button>
            )}
          </div>
          <Button variant="secondary" className="mt-4 w-full lg:hidden" onClick={() => setGridOpen(true)}>
            <Grid3x3 className="h-4 w-4" /> Daftar soal ({counts.answered}/{s.questions.length} dijawab)
          </Button>
        </main>

        <aside className="hidden lg:block">
          <Card className="sticky top-20 max-h-[calc(100dvh-6rem)] overflow-y-auto p-4">
            <p className="mb-3 text-sm font-semibold">
              {counts.answered}/{s.questions.length} dijawab · {counts.flagged} ragu-ragu
            </p>
            <NumberGrid s={s} onPick={(i) => go(i)} />
          </Card>
        </aside>
      </div>

      <Modal open={gridOpen} title="Daftar soal" onClose={() => setGridOpen(false)}>
        <NumberGrid
          s={s}
          onPick={(i) => {
            go(i)
            setGridOpen(false)
          }}
        />
      </Modal>

      <Modal
        open={confirmOpen}
        title="Selesaikan tryout?"
        onClose={() => setConfirmOpen(false)}
        footer={
          <>
            <Button variant="secondary" onClick={() => setConfirmOpen(false)}>
              Kembali mengerjakan
            </Button>
            <Button variant="danger" onClick={() => finish(false)}>
              Ya, selesai
            </Button>
          </>
        }
      >
        <ul className="space-y-1 text-sm">
          <li>
            Dijawab: <strong>{counts.answered}</strong> dari {s.questions.length}
          </li>
          <li className={counts.empty ? 'font-semibold text-rose-600' : ''}>
            Belum dijawab: {counts.empty} {counts.empty > 0 && '— tidak ada nilai minus, sebaiknya isi semua!'}
          </li>
          <li className={counts.flagged ? 'text-amber-600' : ''}>Ragu-ragu: {counts.flagged}</li>
          <li>Sisa waktu: {formatClock(remaining)}</li>
        </ul>
      </Modal>
    </div>
  )
}
