import { useState } from 'react'
import { ChevronRight, Eye, RotateCcw, Sparkles } from 'lucide-react'
import type { Question, Step } from '../lib/types'
import { letter } from '../lib/format'
import { cn } from '../lib/style'
import { Button, Card } from './ui'
import { QuestionView } from './QuestionView'
import { TrickChip } from './TrickChip'
import type { TrickTitles } from '../lib/tricks'

interface Props {
  index: number
  title: string
  q: Question
  takeaway?: string
  titles?: TrickTitles
  onDone?: () => void
}

/** Worked example: try first, then reveal the penerapan one step at a time. */
export function WorkedExampleCard({ index, title, q, takeaway, titles, onDone }: Props) {
  const [tryAnswer, setTryAnswer] = useState<number | null>(null)
  const [step, setStep] = useState(-1)
  const steps: Step[] = q.steps ?? q.explanation.map((text) => ({ text }))
  const shown = steps.slice(0, step + 1)
  const eliminated = shown.flatMap((s) => s.eliminate ?? [])
  const done = step >= steps.length - 1
  const revealed = done || shown.some((s) => s.answer !== undefined || s.revealScores)
  const isTkp = q.subtes === 'tkp'

  const next = () => {
    const n = step + 1
    setStep(n)
    if (n >= steps.length - 1) onDone?.()
  }

  return (
    <Card className="p-4 sm:p-6">
      <div className="mb-3 flex flex-wrap items-center gap-2">
        <span className="rounded-full bg-blue-600 px-2.5 py-0.5 text-xs font-bold text-white">Contoh {index + 1}</span>
        <h3 className="font-semibold">{title}</h3>
      </div>
      <QuestionView q={q} selected={tryAnswer} onSelect={step < 0 ? setTryAnswer : undefined} eliminated={eliminated} reveal={revealed} showNotes={revealed} />

      {step < 0 ? (
        <div className="mt-4 flex flex-wrap items-center gap-3">
          <p className="text-sm text-slate-600 dark:text-slate-400">
            {tryAnswer === null ? 'Coba jawab dulu, lalu buka penerapannya.' : `Jawabanmu: ${letter(tryAnswer)}. Sekarang cek dengan penerapan trik.`}
          </p>
          <Button onClick={next}>
            <Eye className="h-4 w-4" /> Lihat penerapan langkah demi langkah
          </Button>
        </div>
      ) : (
        <div className="mt-5">
          <h4 className="mb-2 flex items-center gap-2 text-sm font-bold uppercase tracking-wide text-slate-500">
            <Sparkles className="h-4 w-4" /> Penerapan
          </h4>
          <ol className="space-y-2">
            {shown.map((s, i) => (
              <li key={i} className={cn('flex gap-3 rounded-xl border p-3', i === step ? 'border-blue-300 bg-blue-50/60 dark:border-blue-800 dark:bg-blue-950/30' : 'border-slate-200 dark:border-slate-800')}>
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-slate-800 text-xs font-bold text-white dark:bg-slate-200 dark:text-slate-900">{i + 1}</span>
                <div className="min-w-0 flex-1 space-y-2">
                  <p className="text-[15px] leading-relaxed">{s.text}</p>
                  <div className="flex flex-wrap items-center gap-2">
                    {s.trickId && <TrickChip id={s.trickId} titles={titles} />}
                    {s.eliminate && s.eliminate.length > 0 && (
                      <span className="text-xs text-slate-500">Dicoret: {s.eliminate.map(letter).join(', ')}</span>
                    )}
                  </div>
                </div>
              </li>
            ))}
          </ol>
          <div className="mt-4 flex flex-wrap items-center gap-3">
            {!done ? (
              <Button onClick={next}>
                Langkah berikutnya <ChevronRight className="h-4 w-4" />
              </Button>
            ) : (
              <Button
                variant="secondary"
                onClick={() => {
                  setStep(-1)
                  setTryAnswer(null)
                }}
              >
                <RotateCcw className="h-4 w-4" /> Ulangi contoh
              </Button>
            )}
            <span className="text-xs text-slate-500">
              Langkah {Math.min(step + 1, steps.length)} dari {steps.length}
            </span>
          </div>
          {done && (
            <div className="mt-4 space-y-2">
              {tryAnswer !== null && (
                <p className="text-sm">
                  {isTkp
                    ? `Pilihanmu (${letter(tryAnswer)}) bernilai ${q.scores?.[tryAnswer]} poin.`
                    : tryAnswer === q.answer
                      ? '✅ Jawaban awalmu sudah benar.'
                      : `Jawaban awalmu ${letter(tryAnswer)}, jawaban yang tepat ${letter(q.answer!)}.`}
                </p>
              )}
              {takeaway && (
                <p className="rounded-xl border border-amber-200 bg-amber-50 p-3 text-sm text-amber-900 dark:border-amber-900 dark:bg-amber-950/40 dark:text-amber-100">
                  <strong>Intinya:</strong> {takeaway}
                </p>
              )}
            </div>
          )}
        </div>
      )}
    </Card>
  )
}
