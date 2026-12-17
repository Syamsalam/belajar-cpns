import type { SubtesId } from './types'

export function cn(...parts: (string | false | null | undefined)[]): string {
  return parts.filter(Boolean).join(' ')
}

/** Badge colours for TKP option scores 1–5. */
export const SCORE_STYLE: Record<number, string> = {
  5: 'bg-emerald-600 text-white',
  4: 'bg-lime-500 text-lime-950',
  3: 'bg-amber-400 text-amber-950',
  2: 'bg-orange-500 text-white',
  1: 'bg-rose-600 text-white',
}

/** Literal class names per subtes (Tailwind cannot see dynamically built names). */
export const ACCENT: Record<SubtesId, { badge: string; bar: string; text: string; border: string; soft: string; solid: string }> = {
  twk: {
    badge: 'bg-sky-100 text-sky-800 dark:bg-sky-900/50 dark:text-sky-200',
    bar: 'bg-sky-500',
    text: 'text-sky-700 dark:text-sky-300',
    border: 'border-sky-200 dark:border-sky-900',
    soft: 'bg-sky-50 dark:bg-sky-950/40',
    solid: 'bg-sky-600 hover:bg-sky-700 text-white',
  },
  tiu: {
    badge: 'bg-amber-100 text-amber-800 dark:bg-amber-900/50 dark:text-amber-200',
    bar: 'bg-amber-500',
    text: 'text-amber-700 dark:text-amber-300',
    border: 'border-amber-200 dark:border-amber-900',
    soft: 'bg-amber-50 dark:bg-amber-950/40',
    solid: 'bg-amber-600 hover:bg-amber-700 text-white',
  },
  tkp: {
    badge: 'bg-emerald-100 text-emerald-800 dark:bg-emerald-900/50 dark:text-emerald-200',
    bar: 'bg-emerald-500',
    text: 'text-emerald-700 dark:text-emerald-300',
    border: 'border-emerald-200 dark:border-emerald-900',
    soft: 'bg-emerald-50 dark:bg-emerald-950/40',
    solid: 'bg-emerald-600 hover:bg-emerald-700 text-white',
  },
}
