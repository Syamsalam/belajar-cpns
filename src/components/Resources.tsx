import { Suspense, use } from 'react'
import { ExternalLink, FileText, PlayCircle } from 'lucide-react'
import type { VideoLink } from '../content/types'
import { pdfAvailable, pdfUrl } from '../lib/hooks'
import type { PdfLink } from '../content/general/pdfs'

function youtubeId(url: string): string | null {
  return /(?:v=|youtu\.be\/)([\w-]{6,})/.exec(url)?.[1] ?? null
}

export function VideoList({ videos }: { videos: VideoLink[] }) {
  if (videos.length === 0) return null
  return (
    <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
      {videos.map((v) => {
        const id = youtubeId(v.url)
        return (
          <a
            key={v.url}
            href={v.url}
            target="_blank"
            rel="noopener noreferrer"
            className="group overflow-hidden rounded-xl border border-slate-200 bg-white transition-shadow hover:shadow-md dark:border-slate-800 dark:bg-slate-900"
          >
            <div className="relative aspect-video bg-slate-200 dark:bg-slate-800">
              {id && <img src={`https://i.ytimg.com/vi/${id}/mqdefault.jpg`} alt="" loading="lazy" className="h-full w-full object-cover" />}
              <PlayCircle className="absolute inset-0 m-auto h-12 w-12 text-white drop-shadow-lg transition-transform group-hover:scale-110" aria-hidden />
            </div>
            <div className="p-3">
              <p className="line-clamp-2 text-sm font-semibold">{v.title}</p>
              <p className="mt-1 flex items-center gap-1 text-xs text-slate-500">
                {v.channel} <ExternalLink className="h-3 w-3" aria-hidden />
              </p>
            </div>
          </a>
        )
      })}
    </div>
  )
}

function PdfListInner({ links }: { links: PdfLink[] }) {
  const ok = use(pdfAvailable())
  if (!ok || links.length === 0) return null
  return (
    <div>
      <h3 className="mb-2 flex items-center gap-2 font-semibold">
        <FileText className="h-4 w-4" /> Latihan tambahan dari PDF lokal
      </h3>
      <p className="mb-3 text-xs text-slate-500">Hanya muncul saat app dijalankan di laptop (npm run dev/preview). File tidak ikut dipublikasikan.</p>
      <ul className="grid gap-2 sm:grid-cols-2">
        {links.map((l) => (
          <li key={l.path}>
            <a
              href={pdfUrl(l.path)}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-start gap-2 rounded-lg border border-slate-200 px-3 py-2 text-sm hover:bg-slate-50 dark:border-slate-800 dark:hover:bg-slate-800"
            >
              <FileText className="mt-0.5 h-4 w-4 shrink-0 text-rose-500" aria-hidden />
              <span>
                <span className="font-medium">{l.title}</span>
                {l.note && <span className="block text-xs text-slate-500">{l.note}</span>}
              </span>
            </a>
          </li>
        ))}
      </ul>
    </div>
  )
}

/** Links to the locally downloaded PDFs; renders nothing on GitHub Pages. */
export function PdfList({ links }: { links: PdfLink[] }) {
  return (
    <Suspense fallback={null}>
      <PdfListInner links={links} />
    </Suspense>
  )
}
