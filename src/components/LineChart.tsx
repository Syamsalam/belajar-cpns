export interface Series {
  name: string
  /** Literal stroke colour class, e.g. "stroke-blue-600". */
  stroke: string
  fill: string
  values: (number | null)[]
}

interface Props {
  series: Series[]
  labels: string[]
  max: number
  refLines?: { value: number; label: string }[]
  height?: number
}

const W = 640
const PAD = { l: 40, r: 16, t: 16, b: 28 }

/** Minimal responsive line chart (SVG) for score history. */
export function LineChart({ series, labels, max, refLines = [], height = 240 }: Props) {
  const H = height
  const n = labels.length
  const x = (i: number) => (n <= 1 ? PAD.l + (W - PAD.l - PAD.r) / 2 : PAD.l + (i * (W - PAD.l - PAD.r)) / (n - 1))
  const y = (v: number) => PAD.t + (1 - v / max) * (H - PAD.t - PAD.b)
  const ticks = [0, 0.25, 0.5, 0.75, 1].map((f) => Math.round(f * max))
  const every = Math.max(1, Math.ceil(n / 8))
  return (
    <figure>
      <svg viewBox={`0 0 ${W} ${H}`} className="w-full text-slate-400" role="img" aria-label="Grafik perkembangan skor">
        {ticks.map((t) => (
          <g key={t}>
            <line x1={PAD.l} x2={W - PAD.r} y1={y(t)} y2={y(t)} stroke="currentColor" strokeOpacity="0.25" />
            <text x={PAD.l - 6} y={y(t) + 4} textAnchor="end" fontSize="11" fill="currentColor">
              {t}
            </text>
          </g>
        ))}
        {refLines.map((r) => (
          <g key={r.label}>
            <line x1={PAD.l} x2={W - PAD.r} y1={y(r.value)} y2={y(r.value)} stroke="#e11d48" strokeDasharray="6 4" strokeWidth="1.5" />
            <text x={W - PAD.r} y={y(r.value) - 5} textAnchor="end" fontSize="11" fill="#e11d48">
              {r.label}
            </text>
          </g>
        ))}
        {labels.map((l, i) =>
          i % every === 0 || i === n - 1 ? (
            <text key={i} x={x(i)} y={H - 8} textAnchor="middle" fontSize="11" fill="currentColor">
              {l}
            </text>
          ) : null,
        )}
        {series.map((s) => {
          const pts = s.values.map((v, i) => (v === null ? null : ([x(i), y(v)] as const))).filter((p): p is readonly [number, number] => p !== null)
          return (
            <g key={s.name}>
              {pts.length > 1 && <polyline points={pts.map((p) => p.join(',')).join(' ')} fill="none" className={s.stroke} strokeWidth="2.5" strokeLinejoin="round" />}
              {pts.map(([px, py], i) => (
                <circle key={i} cx={px} cy={py} r="4" className={s.fill} />
              ))}
            </g>
          )
        })}
      </svg>
      <figcaption className="mt-2 flex flex-wrap gap-4 text-xs text-slate-600 dark:text-slate-400">
        {series.map((s) => (
          <span key={s.name} className="flex items-center gap-1.5">
            <span className={`h-2.5 w-2.5 rounded-full ${s.fill}`} /> {s.name}
          </span>
        ))}
      </figcaption>
    </figure>
  )
}
