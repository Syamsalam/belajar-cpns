import { useRef, useState } from 'react'
import { Link } from 'react-router'
import { Download, Trash2, Upload } from 'lucide-react'
import { SUBTES, SUBTES_ORDER, modeLabel } from '../lib/constants'
import { formatDate } from '../lib/format'
import { ACCENT, cn } from '../lib/style'
import type { SubtesId, TryoutResult } from '../lib/types'
import { isTryoutResult, useHistory } from '../store/history'
import { useProgress } from '../store/progress'
import { Button, Card, SectionTitle } from '../components/ui'
import { LineChart } from '../components/LineChart'
import { Modal } from '../components/Modal'

const STROKE: Record<SubtesId, { stroke: string; fill: string }> = {
  twk: { stroke: 'stroke-sky-500', fill: 'fill-sky-500' },
  tiu: { stroke: 'stroke-amber-500', fill: 'fill-amber-500' },
  tkp: { stroke: 'stroke-emerald-500', fill: 'fill-emerald-500' },
}

function shortDate(ts: number) {
  return new Intl.DateTimeFormat('id-ID', { day: 'numeric', month: 'short' }).format(ts)
}

function exportFile(results: TryoutResult[]) {
  const blob = new Blob([JSON.stringify({ app: 'belajar-cpns', version: 1, exportedAt: new Date().toISOString(), results }, null, 1)], { type: 'application/json' })
  const a = document.createElement('a')
  a.href = URL.createObjectURL(blob)
  a.download = `riwayat-belajar-cpns-${new Date().toISOString().slice(0, 10)}.json`
  a.click()
  setTimeout(() => URL.revokeObjectURL(a.href), 1000)
}

export default function HistoryPage() {
  const results = useHistory((s) => s.results)
  const remove = useHistory((s) => s.remove)
  const clear = useHistory((s) => s.clear)
  const importMany = useHistory((s) => s.importMany)
  const resetProgress = useProgress((s) => s.reset)
  const fileRef = useRef<HTMLInputElement>(null)
  const [message, setMessage] = useState<string | null>(null)
  const [confirm, setConfirm] = useState<'history' | 'progress' | null>(null)

  const skd = results.filter((r) => r.mode === 'skd')
  const scoreOf = (r: TryoutResult, s: SubtesId) => r.scores.find((x) => x.subtes === s)?.score ?? null

  const onImport = async (file: File) => {
    try {
      const data = JSON.parse(await file.text())
      const list: unknown[] = Array.isArray(data) ? data : Array.isArray(data?.results) ? data.results : []
      const valid = list.filter(isTryoutResult)
      const added = importMany(valid)
      setMessage(`${added} hasil tryout diimpor${valid.length - added > 0 ? ` (${valid.length - added} sudah ada)` : ''}.`)
    } catch {
      setMessage('File tidak dapat dibaca. Pastikan memilih file ekspor dari aplikasi ini.')
    }
  }

  return (
    <div className="space-y-8">
      <header className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold tracking-tight sm:text-3xl">Riwayat & perkembangan</h1>
          <p className="mt-2 text-slate-600 dark:text-slate-400">Disimpan di browser perangkat ini. Pakai ekspor/impor untuk memindahkan riwayat antara laptop dan HP.</p>
        </div>
        <div className="flex flex-wrap gap-2">
          <Button variant="secondary" disabled={results.length === 0} onClick={() => exportFile(results)}>
            <Download className="h-4 w-4" /> Ekspor
          </Button>
          <Button variant="secondary" onClick={() => fileRef.current?.click()}>
            <Upload className="h-4 w-4" /> Impor
          </Button>
          <input
            ref={fileRef}
            type="file"
            accept="application/json,.json"
            className="hidden"
            onChange={(e) => {
              const f = e.target.files?.[0]
              if (f) onImport(f)
              e.target.value = ''
            }}
          />
        </div>
      </header>
      {message && (
        <p className="rounded-xl border border-blue-200 bg-blue-50 px-4 py-2 text-sm text-blue-900 dark:border-blue-900 dark:bg-blue-950/40 dark:text-blue-100" role="status">
          {message}
        </p>
      )}

      {results.length === 0 ? (
        <Card className="p-8 text-center">
          <p className="font-semibold">Belum ada riwayat tryout.</p>
          <Link to="/tryout" className="mt-3 inline-block rounded-xl bg-blue-600 px-4 py-2 font-semibold text-white hover:bg-blue-700">
            Mulai tryout
          </Link>
        </Card>
      ) : (
        <>
          {skd.length > 0 && (
            <section>
              <SectionTitle sub="Garis merah: jumlah minimal ketiga ambang batas (65 + 80 + 166 = 311).">Total nilai SKD lengkap</SectionTitle>
              <Card className="p-4">
                <LineChart
                  labels={skd.map((r) => shortDate(r.finishedAt))}
                  max={550}
                  refLines={[{ value: 311, label: '311' }]}
                  series={[{ name: 'Total SKD', stroke: 'stroke-blue-600', fill: 'fill-blue-600', values: skd.map((r) => r.total) }]}
                />
              </Card>
            </section>
          )}

          <section>
            <SectionTitle sub="Semua tryout yang memuat subtes tersebut. Garis merah = ambang batas.">Nilai per subtes</SectionTitle>
            <div className="grid gap-4 lg:grid-cols-3">
              {SUBTES_ORDER.map((s) => {
                const rs = results.filter((r) => scoreOf(r, s) !== null)
                return (
                  <Card key={s} className="p-4">
                    <p className={cn('mb-2 text-sm font-bold', ACCENT[s].text)}>{SUBTES[s].name}</p>
                    {rs.length === 0 ? (
                      <p className="text-sm text-slate-500">Belum ada data.</p>
                    ) : (
                      <LineChart
                        height={200}
                        labels={rs.map((r) => shortDate(r.finishedAt))}
                        max={SUBTES[s].max}
                        refLines={[{ value: SUBTES[s].passingGrade, label: String(SUBTES[s].passingGrade) }]}
                        series={[{ name: SUBTES[s].short, ...STROKE[s], values: rs.map((r) => scoreOf(r, s)) }]}
                      />
                    )}
                  </Card>
                )
              })}
            </div>
          </section>

          <section>
            <SectionTitle>Semua hasil</SectionTitle>
            <Card className="overflow-x-auto">
              <table className="w-full min-w-[640px] text-sm">
                <thead>
                  <tr className="border-b border-slate-200 text-left text-slate-500 dark:border-slate-800">
                    <th className="px-4 py-2 font-semibold">Tanggal</th>
                    <th className="px-4 py-2 font-semibold">Jenis</th>
                    <th className="px-4 py-2 font-semibold">TWK</th>
                    <th className="px-4 py-2 font-semibold">TIU</th>
                    <th className="px-4 py-2 font-semibold">TKP</th>
                    <th className="px-4 py-2 font-semibold">Total</th>
                    <th className="px-4 py-2" />
                  </tr>
                </thead>
                <tbody>
                  {[...results].reverse().map((r) => (
                    <tr key={r.id} className="border-b border-slate-100 last:border-0 dark:border-slate-800">
                      <td className="px-4 py-2 whitespace-nowrap">{formatDate(r.finishedAt)}</td>
                      <td className="px-4 py-2">
                        {modeLabel(r.mode)} · {r.paket ? `P${r.paket}` : 'Acak'}
                      </td>
                      {SUBTES_ORDER.map((s) => {
                        const sc = r.scores.find((x) => x.subtes === s)
                        return (
                          <td key={s} className={cn('px-4 py-2 tabular-nums font-semibold', sc ? (sc.passed ? 'text-emerald-600' : 'text-rose-600') : 'text-slate-300')}>
                            {sc ? sc.score : '—'}
                          </td>
                        )
                      })}
                      <td className="px-4 py-2 font-bold tabular-nums">
                        {r.total}
                        <span className="text-xs font-normal text-slate-400">/{r.totalMax}</span>
                      </td>
                      <td className="px-4 py-2 text-right whitespace-nowrap">
                        <Link to={`/hasil/${r.id}`} className="font-semibold text-blue-700 hover:underline dark:text-blue-300">
                          Lihat
                        </Link>
                        <button type="button" onClick={() => remove(r.id)} className="ml-3 align-middle text-slate-400 hover:text-rose-600" aria-label="Hapus hasil ini">
                          <Trash2 className="inline h-4 w-4" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </Card>
          </section>
        </>
      )}

      <section className="flex flex-wrap gap-2 border-t border-slate-200 pt-6 dark:border-slate-800">
        <Button variant="ghost" className="text-rose-600" disabled={results.length === 0} onClick={() => setConfirm('history')}>
          <Trash2 className="h-4 w-4" /> Hapus semua riwayat
        </Button>
        <Button variant="ghost" className="text-rose-600" onClick={() => setConfirm('progress')}>
          <Trash2 className="h-4 w-4" /> Reset progres belajar
        </Button>
      </section>

      <Modal
        open={confirm !== null}
        title={confirm === 'history' ? 'Hapus semua riwayat tryout?' : 'Reset progres belajar?'}
        onClose={() => setConfirm(null)}
        footer={
          <>
            <Button variant="secondary" onClick={() => setConfirm(null)}>
              Batal
            </Button>
            <Button
              variant="danger"
              onClick={() => {
                if (confirm === 'history') clear()
                else resetProgress()
                setConfirm(null)
              }}
            >
              Ya, hapus
            </Button>
          </>
        }
      >
        <p className="text-sm text-slate-600 dark:text-slate-400">
          {confirm === 'history' ? 'Semua hasil tryout di perangkat ini akan dihapus. Ekspor dulu jika ingin menyimpannya.' : 'Tanda contoh yang sudah dibuka dan jumlah latihan per modul akan dikosongkan.'}
        </p>
      </Modal>
    </div>
  )
}
