import type { ReactNode } from 'react'
import { Check, X } from 'lucide-react'
import type { Question } from '../lib/types'
import { letter } from '../lib/format'
import { cn, SCORE_STYLE } from '../lib/style'
import { FigureSvg, QuestionMarkBox } from './FigureSvg'

interface Props {
  q: Question
  selected?: number | null
  onSelect?: (i: number) => void
  /** Options crossed out (step-by-step elimination). */
  eliminated?: number[]
  /** Show the key (TWK/TIU) or the TKP scores. */
  reveal?: boolean
  /** With reveal on TKP questions: show why each option gets its score. */
  showNotes?: boolean
  /** Large figures for the main exam screen. */
  large?: boolean
}

function StemText({ text }: { text: string }) {
  const lines = text.split('\n')
  return (
    <div className="space-y-1.5 text-[15px] leading-relaxed sm:text-base">
      {lines.map((line, i) => {
        const premis = /^(Premis \d+:)(.*)$/.exec(line)
        if (premis)
          return (
            <p key={i}>
              <span className="font-semibold">{premis[1]}</span>
              {premis[2]}
            </p>
          )
        if (/^\(\d+\)/.test(line)) return <p key={i} className="pl-4">{line}</p>
        return <p key={i}>{line}</p>
      })}
    </div>
  )
}

function StemFigures({ q, size }: { q: Question; size: number }) {
  if (!q.stemFigures) return null
  const cells: ReactNode[] = []
  q.stemFigures.forEach((f, i) => {
    if (q.figureLayout === 'analogy' && i === 1) cells.push(<span key={`s${i}`} className="text-2xl font-bold text-slate-400">:</span>)
    if (q.figureLayout === 'analogy' && i === 2) cells.push(<span key={`s${i}`} className="text-2xl font-bold text-slate-400">=</span>)
    if (q.figureLayout === 'analogy' && i === 3) cells.push(<span key={`s${i}`} className="text-2xl font-bold text-slate-400">:</span>)
    cells.push(
      <div key={i} className="flex flex-col items-center gap-1">
        {f ? <FigureSvg spec={f} size={size} label={`gambar ${i + 1}`} /> : <QuestionMarkBox size={size} />}
        {q.figureLayout === 'series' && <span className="text-xs text-slate-500">{i + 1}</span>}
      </div>,
    )
  })
  return <div className="my-4 flex flex-wrap items-center gap-2 sm:gap-3">{cells}</div>
}

export function QuestionView({ q, selected = null, onSelect, eliminated = [], reveal = false, showNotes = false, large = false }: Props) {
  const isTkp = q.subtes === 'tkp'
  const figSize = large ? 92 : 76
  const optionState = (i: number) => {
    const isSel = selected === i
    const isKey = !isTkp && reveal && q.answer === i
    const wrongSel = !isTkp && reveal && isSel && q.answer !== i
    return { isSel, isKey, wrongSel, gone: eliminated.includes(i) && !isKey }
  }

  return (
    <div>
      <StemText text={q.stem} />
      <StemFigures q={q} size={figSize} />
      <div role="radiogroup" aria-label="Pilihan jawaban" className={cn('mt-4', q.optionFigures ? 'grid grid-cols-3 gap-2 sm:grid-cols-5 sm:gap-3' : 'space-y-2')}>
        {q.options.map((opt, i) => {
          const s = optionState(i)
          const score = isTkp && reveal ? q.scores?.[i] : undefined
          return (
            <button
              key={i}
              type="button"
              role="radio"
              aria-checked={s.isSel}
              disabled={!onSelect}
              onClick={() => onSelect?.(i)}
              className={cn(
                'group relative w-full rounded-xl border-2 text-left transition-colors',
                q.optionFigures ? 'flex flex-col items-center gap-1 p-2' : 'flex items-start gap-3 px-3 py-2.5',
                onSelect ? 'cursor-pointer' : 'cursor-default',
                s.isKey
                  ? 'border-emerald-500 bg-emerald-50 dark:bg-emerald-950/40'
                  : s.wrongSel
                    ? 'border-rose-500 bg-rose-50 dark:bg-rose-950/40'
                    : s.isSel
                      ? 'border-blue-600 bg-blue-50 dark:bg-blue-950/50'
                      : 'border-slate-200 bg-white hover:border-slate-400 dark:border-slate-700 dark:bg-slate-900 dark:hover:border-slate-500',
                s.gone && 'opacity-40',
              )}
            >
              <span
                className={cn(
                  'flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-sm font-bold',
                  s.isKey ? 'bg-emerald-600 text-white' : s.wrongSel ? 'bg-rose-600 text-white' : s.isSel ? 'bg-blue-600 text-white' : 'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-200',
                )}
              >
                {s.isKey ? <Check className="h-4 w-4" /> : s.wrongSel ? <X className="h-4 w-4" /> : letter(i)}
              </span>
              {q.optionFigures ? (
                <FigureSvg spec={q.optionFigures[i]} size={figSize} label={`pilihan ${letter(i)}`} className={s.gone ? 'line-through' : undefined} />
              ) : (
                <span className="flex-1">
                  <span className={cn('text-[15px] leading-relaxed', s.gone && 'line-through')}>{opt}</span>
                  {score !== undefined && showNotes && q.optionNotes?.[i] && (
                    <span className="mt-1 block text-sm text-slate-600 dark:text-slate-400">{q.optionNotes[i]}</span>
                  )}
                </span>
              )}
              {score !== undefined && (
                <span className={cn('shrink-0 rounded-md px-2 py-0.5 text-xs font-bold', SCORE_STYLE[score])} aria-label={`skor ${score}`}>
                  {score}
                </span>
              )}
              {s.gone && <span className="absolute inset-x-3 top-1/2 h-0.5 -translate-y-1/2 bg-slate-500/60" aria-hidden />}
            </button>
          )
        })}
      </div>
    </div>
  )
}
