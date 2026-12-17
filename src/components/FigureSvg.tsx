import { useId } from 'react'
import { elementPolygon, halfClipPolygon } from '../lib/figure'
import type { FigureElement, FigureSpec } from '../lib/types'
import { cn } from '../lib/style'

const pts = (p: [number, number][]) => p.map(([x, y]) => `${x.toFixed(2)},${y.toFixed(2)}`).join(' ')

function fillFor(el: FigureElement, hatchId: string): string {
  if (el.shape === 'dot' || el.fill === 'solid') return 'currentColor'
  if (el.fill === 'hatch') return `url(#${hatchId})`
  return 'none'
}

function Shape({ el, hatchId, clipId }: { el: FigureElement; hatchId: string; clipId: string }) {
  const fill = fillFor(el, hatchId)
  const common = { stroke: 'currentColor', strokeWidth: 3, strokeLinejoin: 'round' as const }
  const poly = elementPolygon(el)
  const outline = poly ? (
    <polygon points={pts(poly)} fill={el.fill === 'half' ? 'none' : fill} {...common} />
  ) : (
    <circle cx={el.x} cy={el.y} r={el.size / 2} fill={el.fill === 'half' ? 'none' : fill} {...common} />
  )
  if (el.fill !== 'half') return outline
  return (
    <g>
      <clipPath id={clipId}>
        <polygon points={pts(halfClipPolygon(el))} />
      </clipPath>
      <g clipPath={`url(#${clipId})`}>
        {poly ? <polygon points={pts(poly)} fill="currentColor" /> : <circle cx={el.x} cy={el.y} r={el.size / 2} fill="currentColor" />}
      </g>
      {outline}
    </g>
  )
}

export function FigureSvg({ spec, size = 88, className, label }: { spec: FigureSpec; size?: number; className?: string; label?: string }) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const hatchId = `hatch-${uid}`
  return (
    <svg viewBox="0 0 100 100" width={size} height={size} className={cn('text-slate-800 dark:text-slate-100', className)} role="img" aria-label={label ?? 'gambar'}>
      <defs>
        <pattern id={hatchId} width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <line x1="0" y1="0" x2="0" y2="8" stroke="currentColor" strokeWidth="2.5" />
        </pattern>
      </defs>
      {spec.frame === 'square' && <rect x="1.5" y="1.5" width="97" height="97" rx="6" fill="none" stroke="currentColor" strokeOpacity="0.25" strokeWidth="2" />}
      {spec.frame === 'circle' && <circle cx="50" cy="50" r="48" fill="none" stroke="currentColor" strokeOpacity="0.25" strokeWidth="2" />}
      {spec.elements.map((el, i) => (
        <Shape key={i} el={el} hatchId={hatchId} clipId={`clip-${uid}-${i}`} />
      ))}
    </svg>
  )
}

export function QuestionMarkBox({ size = 88 }: { size?: number }) {
  return (
    <div
      className="flex items-center justify-center rounded-lg border-2 border-dashed border-slate-400 text-3xl font-bold text-slate-400 dark:border-slate-600"
      style={{ width: size, height: size }}
      aria-label="gambar yang dicari"
    >
      ?
    </div>
  )
}
