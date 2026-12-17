import { Suspense, useEffect } from 'react'
import { NavLink, Outlet, useLocation } from 'react-router'
import { BookOpen, GraduationCap, History, Home, Lightbulb, Timer } from 'lucide-react'
import { cn } from '../lib/style'
import { ThemeToggle } from './ThemeToggle'
import { Spinner } from './ui'
import { useSession } from '../store/session'

const LINKS = [
  { to: '/', label: 'Beranda', icon: Home, end: true },
  { to: '/belajar', label: 'Belajar', icon: BookOpen },
  { to: '/strategi', label: 'Strategi', icon: Lightbulb },
  { to: '/tryout', label: 'Tryout', icon: Timer },
  { to: '/riwayat', label: 'Riwayat', icon: History },
]

function ScrollToTop() {
  const { pathname, search } = useLocation()
  useEffect(() => {
    if (!search.includes('trik=')) window.scrollTo({ top: 0 })
  }, [pathname, search])
  return null
}

export function Layout() {
  const active = useSession((s) => s.session)
  return (
    <div className="flex min-h-dvh flex-col">
      <ScrollToTop />
      <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/90 backdrop-blur dark:border-slate-800 dark:bg-slate-950/90">
        <div className="mx-auto flex max-w-6xl items-center gap-2 px-4 py-2.5">
          <NavLink to="/" className="mr-2 flex items-center gap-2 font-extrabold tracking-tight">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-600 text-white">
              <GraduationCap className="h-5 w-5" />
            </span>
            <span className="hidden sm:inline">Belajar SKD</span>
          </NavLink>
          <nav className="flex flex-1 items-center gap-1 overflow-x-auto" aria-label="Navigasi utama">
            {LINKS.map(({ to, label, icon: Icon, end }) => (
              <NavLink
                key={to}
                to={to}
                end={end}
                className={({ isActive }) =>
                  cn(
                    'flex shrink-0 items-center gap-1.5 rounded-xl px-2.5 py-2 text-sm font-medium transition-colors',
                    isActive ? 'bg-blue-50 text-blue-700 dark:bg-blue-950/60 dark:text-blue-200' : 'text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800',
                  )
                }
              >
                <Icon className="h-4 w-4" aria-hidden />
                <span className="hidden min-[420px]:inline">{label}</span>
              </NavLink>
            ))}
          </nav>
          <ThemeToggle />
        </div>
        {active && (
          <div className="border-t border-amber-200 bg-amber-50 text-amber-900 dark:border-amber-900 dark:bg-amber-950/50 dark:text-amber-100">
            <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-1.5 text-sm">
              <span>Ada tryout yang sedang berjalan — waktunya terus berjalan.</span>
              <NavLink to="/tryout/sesi" className="font-semibold underline underline-offset-2">
                Lanjutkan
              </NavLink>
            </div>
          </div>
        )}
      </header>
      <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-6 sm:py-8">
        <Suspense fallback={<Spinner />}>
          <Outlet />
        </Suspense>
      </main>
      <footer className="border-t border-slate-200 py-6 text-xs text-slate-500 dark:border-slate-800">
        <div className="mx-auto max-w-6xl space-y-1 px-4">
          <p>Semua soal dan materi di aplikasi ini orisinal untuk latihan. Bukan produk resmi BKN maupun Kementerian PANRB.</p>
          <p>Nilai ambang batas mengacu Kepmen PANRB No. 321 Tahun 2024. Skor TKP mengikuti pola penilaian umum, bukan kunci resmi.</p>
        </div>
      </footer>
    </div>
  )
}
