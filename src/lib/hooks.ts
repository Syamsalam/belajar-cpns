import { useEffect, useState } from 'react'

let pdfProbe: Promise<boolean> | null = null

/** GitHub Pages only serves static files, so probing there would just log a 404. */
function isStaticHost(): boolean {
  return typeof location !== 'undefined' && location.hostname.endsWith('.github.io')
}

/** Resolves true only when served by `vite dev/preview` with PDF_ROOT configured (never on GitHub Pages). */
export function pdfAvailable(): Promise<boolean> {
  if (!pdfProbe) {
    pdfProbe = isStaticHost()
      ? Promise.resolve(false)
      : fetch(`${import.meta.env.BASE_URL}__pdf/__health`, { cache: 'no-store' })
          .then(async (r) => r.ok && (await r.json()).ok === true)
          .catch(() => false)
  }
  return pdfProbe
}

export function pdfUrl(path: string): string {
  return `${import.meta.env.BASE_URL}__pdf/${path.split('/').map(encodeURIComponent).join('/')}`
}

/** Current time, refreshed every `ms` milliseconds. */
export function useNow(ms = 1000): number {
  const [now, setNow] = useState(() => Date.now())
  useEffect(() => {
    const t = setInterval(() => setNow(Date.now()), ms)
    return () => clearInterval(t)
  }, [ms])
  return now
}

export function useMediaQuery(query: string): boolean {
  const [match, setMatch] = useState(() => (typeof window !== 'undefined' ? window.matchMedia(query).matches : false))
  useEffect(() => {
    const m = window.matchMedia(query)
    const on = () => setMatch(m.matches)
    m.addEventListener('change', on)
    return () => m.removeEventListener('change', on)
  }, [query])
  return match
}
