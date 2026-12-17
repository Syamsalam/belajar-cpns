import { Link } from 'react-router'
import { Timer } from 'lucide-react'
import { STRATEGI } from '../content/general/strategi'
import { Card } from '../components/ui'

function linkify(text: string) {
  const parts = text.split(/(https:\/\/\S+?)(?=[\s,.)]*(?:\s|$))/)
  return parts.map((p, i) =>
    p.startsWith('https://') ? (
      <a key={i} href={p} target="_blank" rel="noopener noreferrer" className="font-medium text-blue-700 underline dark:text-blue-300">
        {p.replace('https://', '')}
      </a>
    ) : (
      p
    ),
  )
}

export default function StrategiPage() {
  return (
    <div className="space-y-6">
      <header>
        <h1 className="text-2xl font-extrabold tracking-tight sm:text-3xl">Strategi SKD & manajemen waktu</h1>
        <p className="mt-2 text-slate-600 dark:text-slate-400">Aturan main, urutan mengerjakan, dan kebiasaan yang membedakan peserta yang lolos.</p>
      </header>
      <nav className="flex flex-wrap gap-2 text-sm" aria-label="Daftar isi">
        {STRATEGI.map((s) => (
          <a key={s.id} href={`#${s.id}`} onClick={(e) => (e.preventDefault(), document.getElementById(s.id)?.scrollIntoView({ behavior: 'smooth' }))} className="rounded-full border border-slate-300 px-3 py-1 hover:bg-white dark:border-slate-700 dark:hover:bg-slate-900">
            {s.title}
          </a>
        ))}
      </nav>
      {STRATEGI.map((s) => (
        <Card key={s.id} className="scroll-mt-24 p-5 sm:p-6">
          <h2 id={s.id} className="scroll-mt-24 text-lg font-bold">
            {s.title}
          </h2>
          {s.paragraphs?.map((p, i) => (
            <p key={i} className="mt-3 leading-relaxed text-slate-700 dark:text-slate-300">
              {linkify(p)}
            </p>
          ))}
          {s.table && (
            <div className="mt-4 overflow-x-auto">
              <table className="w-full min-w-[520px] border-collapse text-sm">
                <thead>
                  <tr className="border-b border-slate-200 text-left dark:border-slate-700">
                    {s.table.head.map((h) => (
                      <th key={h} className="px-3 py-2 font-semibold">
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {s.table.rows.map((r, i) => (
                    <tr key={i} className="border-b border-slate-100 last:border-0 dark:border-slate-800">
                      {r.map((c, j) => (
                        <td key={j} className="px-3 py-2">
                          {c}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
          {s.bullets && (
            <ul className="mt-3 list-disc space-y-1.5 pl-5 text-slate-700 dark:text-slate-300">
              {s.bullets.map((b, i) => (
                <li key={i}>{linkify(b)}</li>
              ))}
            </ul>
          )}
        </Card>
      ))}
      <Link to="/tryout" className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-2.5 font-semibold text-white hover:bg-blue-700">
        <Timer className="h-4 w-4" /> Latih strategi ini di tryout
      </Link>
    </div>
  )
}
