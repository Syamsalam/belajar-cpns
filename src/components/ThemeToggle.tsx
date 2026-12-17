import { Monitor, Moon, Sun } from 'lucide-react'
import { useTheme, type Theme } from '../store/theme'

const NEXT: Record<Theme, Theme> = { system: 'light', light: 'dark', dark: 'system' }
const LABEL: Record<Theme, string> = { system: 'Tema: ikuti sistem', light: 'Tema: terang', dark: 'Tema: gelap' }

export function ThemeToggle() {
  const theme = useTheme((s) => s.theme)
  const setTheme = useTheme((s) => s.setTheme)
  const Icon = theme === 'dark' ? Moon : theme === 'light' ? Sun : Monitor
  return (
    <button
      type="button"
      onClick={() => setTheme(NEXT[theme])}
      className="rounded-xl p-2 text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800"
      aria-label={`${LABEL[theme]} (klik untuk ganti)`}
      title={LABEL[theme]}
    >
      <Icon className="h-5 w-5" />
    </button>
  )
}
