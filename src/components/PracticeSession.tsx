import { useState } from 'react'
import { ArrowRight, CheckCircle2, Play, RotateCcw, XCircle } from 'lucide-react'
import type { ModuleId, Question, TopicId } from '../lib/types'
import { letter } from '../lib/format'
import type { SubtesContent } from '../content/types'
import type { TrickTitles } from '../lib/tricks'
import { useProgress } from '../store/progress'
import { makeRound, PRACTICE_ROUND as ROUND } from '../tryout/practice'
import { Button, Card, ProgressBar } from './ui'
import { QuestionView } from './QuestionView'
import { TrickChips } from './TrickChip'
import { Explanation } from './Explanation'

interface Props {
  moduleId: ModuleId
  topics: TopicId[]
  content: SubtesContent
  titles?: TrickTitles
}

export function PracticeSession({ moduleId, topics, content, titles }: Props) {
  const [round, setRound] = useState<Question[] | null>(null)
  const [idx, setIdx] = useState(0)
  const [answers, setAnswers] = useState<(number | null)[]>([])
  const recordPractice = useProgress((s) => s.recordPractice)

  const start = () => {
    const seen = useProgress.getState().seen
    const qs = makeRound(topics, content, seen)
    setRound(qs)
    setIdx(0)
    setAnswers(qs.map(() => null))
  }

  if (!round) {
    return (
      <Card className="flex flex-col items-start gap-3 p-5 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm text-slate-600 dark:text-slate-400">
          {ROUND} soal acak dengan umpan balik langsung. Setiap kali diulang, soalnya berganti.
        </p>
        <Button onClick={start}>
          <Play className="h-4 w-4" /> Mulai latihan
        </Button>
      </Card>
    )
  }

  const q = round[idx]
  const chosen = answers[idx]
  const answered = chosen !== null
  const finished = idx >= round.length

  if (finished) {
    const isTkpRound = round.every((x) => x.subtes === 'tkp')
    const points = round.reduce((s, x, i) => s + (answers[i] === null ? 0 : x.subtes === 'tkp' ? (x.scores?.[answers[i]!] ?? 0) : answers[i] === x.answer ? 5 : 0), 0)
    const correct = round.filter((x, i) => (x.subtes === 'tkp' ? x.scores?.[answers[i]!] === 5 : answers[i] === x.answer)).length
    return (
      <Card className="p-5 sm:p-6">
        <h3 className="text-lg font-bold">Hasil latihan</h3>
        <p className="mt-1 text-3xl font-extrabold">
          {isTkpRound ? `${points} / ${round.length * 5} poin` : `${correct} / ${round.length} benar`}
        </p>
        <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
          {isTkpRound
            ? `Rata-rata ${(points / round.length).toFixed(1)} poin per soal (ambang TKP ≈ 3,7).`
            : correct >= 4
              ? 'Mantap! Trik sudah mulai menempel.'
              : 'Ulangi penerapan contoh di atas, lalu coba putaran baru.'}
        </p>
        <Button className="mt-4" onClick={start}>
          <RotateCcw className="h-4 w-4" /> Latihan lagi (soal baru)
        </Button>
      </Card>
    )
  }

  const select = (i: number) => {
    if (answered) return
    const next = answers.slice()
    next[idx] = i
    setAnswers(next)
    const ok = q.subtes === 'tkp' ? q.scores?.[i] === 5 : i === q.answer
    recordPractice(moduleId, ok, q.source === 'bank' ? q.id : undefined)
  }

  const isTkp = q.subtes === 'tkp'
  const good = answered && (isTkp ? (q.scores?.[chosen!] ?? 0) >= 4 : chosen === q.answer)

  return (
    <Card className="p-4 sm:p-6">
      <div className="mb-4 flex items-center gap-3">
        <span className="text-sm font-semibold">
          Soal {idx + 1} / {round.length}
        </span>
        <ProgressBar value={idx / round.length} className="flex-1" label="Progres latihan" />
      </div>
      <QuestionView q={q} selected={chosen} onSelect={answered ? undefined : select} reveal={answered} showNotes={answered} />
      {answered && (
        <div className="mt-5 space-y-3">
          <p className={`flex items-center gap-2 font-semibold ${good ? 'text-emerald-700 dark:text-emerald-300' : 'text-rose-700 dark:text-rose-300'}`}>
            {good ? <CheckCircle2 className="h-5 w-5" /> : <XCircle className="h-5 w-5" />}
            {isTkp
              ? `Pilihanmu bernilai ${q.scores?.[chosen!]} poin${q.scores?.[chosen!] === 5 ? ' — sempurna!' : ''}.`
              : chosen === q.answer
                ? 'Benar!'
                : `Belum tepat. Jawaban yang benar ${letter(q.answer!)}.`}
          </p>
          <Explanation q={q} titles={titles} />
          <TrickChips ids={q.trickIds} titles={titles} />
          <Button onClick={() => setIdx(idx + 1)}>
            {idx + 1 < round.length ? 'Soal berikutnya' : 'Lihat hasil'} <ArrowRight className="h-4 w-4" />
          </Button>
        </div>
      )}
    </Card>
  )
}
