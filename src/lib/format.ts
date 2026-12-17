const nf = new Intl.NumberFormat('id-ID', { maximumFractionDigits: 4 })

/** Formats a number the Indonesian way (1.234,5). */
export function fmt(n: number): string {
  return nf.format(Object.is(n, -0) ? 0 : n)
}

export function rupiah(n: number): string {
  return 'Rp' + new Intl.NumberFormat('id-ID').format(n)
}

export function letter(index: number): string {
  return String.fromCharCode(65 + index)
}

export function formatClock(totalSec: number): string {
  const s = Math.max(0, Math.floor(totalSec))
  const h = Math.floor(s / 3600)
  const m = Math.floor((s % 3600) / 60)
  const sec = s % 60
  const mm = String(m).padStart(2, '0')
  const ss = String(sec).padStart(2, '0')
  return h > 0 ? `${h}:${mm}:${ss}` : `${mm}:${ss}`
}

export function formatDuration(totalSec: number): string {
  const m = Math.floor(totalSec / 60)
  const s = Math.round(totalSec % 60)
  if (m === 0) return `${s} detik`
  return s === 0 ? `${m} menit` : `${m} menit ${s} detik`
}

export function formatDate(ts: number): string {
  return new Intl.DateTimeFormat('id-ID', { dateStyle: 'medium', timeStyle: 'short' }).format(ts)
}

export function pct(part: number, whole: number): number {
  return whole === 0 ? 0 : Math.round((part / whole) * 100)
}
