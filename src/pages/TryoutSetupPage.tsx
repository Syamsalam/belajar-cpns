import { useState } from 'react'
import { Link, useNavigate } from 'react-router'
import { AlertCircle, Clock, Keyboard, ListChecks, Play, Shuffle } from 'lucide-react'
import { PAKET_COUNT, SKD, SUBTES, modeMinutes, modeSubtes } from '../lib/constants'
import type { TryoutMode } from '../lib/types'
import { randomSeed } from '../lib/rng'
import { ACCENT, cn } from '../lib/style'
import { formatClock } from '../lib/format'
import { useNow } from '../lib/hooks'
import { loadSubtesMany } from '../content'
import { TRYOUT_PDFS } from '../content/general/pdfs'
import { assembleTryout } from '../tryout/assemble'
import { finishSession, useSession } from '../store/session'
import { useProgress } from '../store/progress'
import { Button, Card, ErrorBox } from '../components/ui'
import { Modal } from '../components/Modal'
import { PdfList } from '../components/Resources'

const MODES: { id: TryoutMode; title: string; desc: string }[] = [
  { id: 'skd', title: 'SKD Lengkap', desc: `${SKD.questions} soal (TWK → TIU → TKP), seperti ujian sungguhan` },
  { id: 'twk', title: 'TWK saja', desc: `${SUBTES.twk.questions} soal Tes Wawasan Kebangsaan` },
  { id: 'tiu', title: 'TIU saja', desc: `${SUBTES.tiu.questions} soal Tes Intelegensia Umum` },
  { id: 'tkp', title: 'TKP saja', desc: `${SUBTES.tkp.questions} soal Tes Karakteristik Pribadi` },
]

export default function TryoutSetupPage() {
  const navigate = useNavigate()
  const active = useSession((s) => s.session)
  const start = useSession((s) => s.start)
  const clear = useSession((s) => s.clear)
  const [mode, setMode] = useState<TryoutMode>('skd')
  const [paket, setPaket] = useState(1)
  const [minutes, setMinutes] = useState(modeMinutes('skd'))
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [confirmReplace, setConfirmReplace] = useState(false)

  const pickMode = (m: TryoutMode) => {
    setMode(m)
    setMinutes(modeMinutes(m))
  }

  const begin = async () => {
    setLoading(true)
    setError(null)
    try {
      const contents = await loadSubtesMany(modeSubtes(mode))
      const questions = assembleTryout({ mode, paket, seed: randomSeed(), contents, seen: useProgress.getState().seen })
      if (questions.length === 0) throw new Error('Bank soal belum tersedia.')
      start({ mode, paket, questions, durationSec: Math.round(minutes * 60) })
      navigate('/tryout/sesi')
    } catch (e) {
      setError(e instanceof Error ? e.message : String(e))
      setLoading(false)
    }
  }

  const count = mode === 'skd' ? SKD.questions : SUBTES[mode].questions
  const now = useNow(1000)
  const remaining = active ? Math.max(0, Math.round((active.endsAt - now) / 1000)) : 0

  return (
    <div className="space-y-6">
      <header>
        <h1 className="text-2xl font-extrabold tracking-tight sm:text-3xl">Tryout gaya CAT BKN</h1>
        <p className="mt-2 text-slate-600 dark:text-slate-400">Pilih jenis tryout dan paket soal. Hasil, analisis kelemahan, dan pembahasan muncul setelah selesai.</p>
      </header>

      {active && (
        <Card className="border-amber-300 p-5 dark:border-amber-800">
          <p className="flex items-center gap-2 font-semibold">
            <AlertCircle className="h-5 w-5 text-amber-500" /> Ada tryout yang sedang berjalan
          </p>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
            {MODES.find((m) => m.id === active.mode)?.title} · {active.answers.filter((a) => a !== null).length}/{active.questions.length} dijawab · sisa waktu {formatClock(remaining)}
          </p>
          <div className="mt-3 flex flex-wrap gap-2">
            <Button onClick={() => navigate('/tryout/sesi')}>Lanjutkan</Button>
            <Button
              variant="secondary"
              onClick={() => {
                const r = finishSession(false)
                if (r) navigate(`/hasil/${r.id}`)
              }}
            >
              Akhiri & lihat hasil
            </Button>
          </div>
        </Card>
      )}

      <section>
        <h2 className="mb-3 font-bold">1. Jenis tryout</h2>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4" role="radiogroup" aria-label="Jenis tryout">
          {MODES.map((m) => (
            <button
              key={m.id}
              type="button"
              role="radio"
              aria-checked={mode === m.id}
              onClick={() => pickMode(m.id)}
              className={cn(
                'rounded-2xl border-2 p-4 text-left transition-colors',
                mode === m.id ? 'border-blue-600 bg-blue-50 dark:bg-blue-950/40' : 'border-slate-200 bg-white hover:border-slate-400 dark:border-slate-800 dark:bg-slate-900',
              )}
            >
              <p className="font-bold">{m.title}</p>
              <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">{m.desc}</p>
              <p className="mt-2 flex items-center gap-1 text-xs text-slate-500">
                <Clock className="h-3.5 w-3.5" /> {modeMinutes(m.id)} menit
              </p>
              {m.id !== 'skd' && <span className={cn('mt-2 inline-block h-1.5 w-10 rounded-full', ACCENT[m.id].bar)} />}
            </button>
          ))}
        </div>
      </section>

      <section>
        <h2 className="mb-3 font-bold">2. Paket soal</h2>
        <div className="flex flex-wrap gap-2" role="radiogroup" aria-label="Paket soal">
          {[...Array.from({ length: PAKET_COUNT }, (_, i) => i + 1), 0].map((p) => (
            <button
              key={p}
              type="button"
              role="radio"
              aria-checked={paket === p}
              onClick={() => setPaket(p)}
              className={cn(
                'flex items-center gap-1.5 rounded-xl border-2 px-4 py-2 text-sm font-semibold',
                paket === p ? 'border-blue-600 bg-blue-50 text-blue-800 dark:bg-blue-950/40 dark:text-blue-200' : 'border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900',
              )}
            >
              {p === 0 ? (
                <>
                  <Shuffle className="h-4 w-4" /> Acak
                </>
              ) : (
                `Paket ${p}`
              )}
            </button>
          ))}
        </div>
        <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
          Paket 1–{PAKET_COUNT} berisi soal TWK/TKP yang tidak saling tumpang tindih. Paket Acak mendahulukan soal yang belum pernah kamu lihat. Soal TIU numerik & figural selalu dibuat otomatis.
        </p>
      </section>

      <section>
        <h2 className="mb-3 font-bold">3. Waktu</h2>
        <label className="flex flex-wrap items-center gap-3 text-sm">
          <span>Durasi (menit)</span>
          <input
            type="number"
            min={5}
            max={300}
            value={minutes}
            onChange={(e) => setMinutes(Math.max(5, Math.min(300, Number(e.target.value) || 5)))}
            className="w-24 rounded-xl border border-slate-300 bg-white px-3 py-2 dark:border-slate-700 dark:bg-slate-900"
          />
          <span className="text-slate-500">Standar: {modeMinutes(mode)} menit untuk {count} soal.</span>
        </label>
      </section>

      {error && <ErrorBox>Gagal menyiapkan tryout: {error}</ErrorBox>}

      <div className="flex flex-wrap items-center gap-3">
        <Button className="px-6 py-3 text-base" disabled={loading} onClick={() => (active ? setConfirmReplace(true) : begin())}>
          <Play className="h-5 w-5" /> {loading ? 'Menyiapkan…' : 'Mulai tryout'}
        </Button>
        <span className="flex items-center gap-1.5 text-sm text-slate-500">
          <ListChecks className="h-4 w-4" /> {count} soal · {minutes} menit
        </span>
      </div>

      <Card className="p-5">
        <h2 className="flex items-center gap-2 font-bold">
          <Keyboard className="h-5 w-5" /> Tips saat tryout
        </h2>
        <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-slate-700 dark:text-slate-300">
          <li>Kamu boleh melompat ke nomor mana pun lewat panel nomor (misalnya mulai dari TKP).</li>
          <li>Tandai soal yang masih ragu dengan tombol Ragu-ragu, lalu kembali di akhir.</li>
          <li>Pintasan keyboard: A–E atau 1–5 untuk menjawab, ← → untuk pindah soal, R untuk ragu-ragu.</li>
          <li>Waktu tetap berjalan walau halaman ditutup; tryout otomatis selesai saat waktu habis.</li>
        </ul>
        <p className="mt-3 text-sm">
          Belum yakin strateginya? <Link to="/strategi" className="font-semibold text-blue-700 underline dark:text-blue-300">Baca strategi SKD</Link>.
        </p>
      </Card>

      <PdfList links={TRYOUT_PDFS} />

      <Modal
        open={confirmReplace}
        title="Mulai tryout baru?"
        onClose={() => setConfirmReplace(false)}
        footer={
          <>
            <Button variant="secondary" onClick={() => setConfirmReplace(false)}>
              Batal
            </Button>
            <Button
              variant="danger"
              onClick={() => {
                clear()
                setConfirmReplace(false)
                begin()
              }}
            >
              Buang tryout lama & mulai
            </Button>
          </>
        }
      >
        <p className="text-sm text-slate-600 dark:text-slate-400">Tryout yang sedang berjalan akan dibuang tanpa disimpan. Pilih “Akhiri & lihat hasil” jika ingin menyimpannya.</p>
      </Modal>
    </div>
  )
}
