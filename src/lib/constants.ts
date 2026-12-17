import type { SubtesId, TkpTopic, TiuTopic, TopicId, TryoutMode, TwkTopic } from './types'

export interface SubtesMeta {
  id: SubtesId
  short: string
  name: string
  questions: number
  /** Max points: TWK/TIU 5 per correct answer, TKP 5 per question. */
  max: number
  /** Passing grade (nilai ambang batas) SKD 2024 — Kepmen PANRB No. 321 Tahun 2024. */
  passingGrade: number
  /** Default minutes when this subtes is practised on its own. */
  soloMinutes: number
  /** Tailwind colour family used for accents. */
  color: 'sky' | 'amber' | 'emerald'
  scoring: string
}

export const SUBTES: Record<SubtesId, SubtesMeta> = {
  twk: {
    id: 'twk',
    short: 'TWK',
    name: 'Tes Wawasan Kebangsaan',
    questions: 30,
    max: 150,
    passingGrade: 65,
    soloMinutes: 25,
    color: 'sky',
    scoring: 'Benar 5, salah/kosong 0',
  },
  tiu: {
    id: 'tiu',
    short: 'TIU',
    name: 'Tes Intelegensia Umum',
    questions: 35,
    max: 175,
    passingGrade: 80,
    soloMinutes: 40,
    color: 'amber',
    scoring: 'Benar 5, salah/kosong 0',
  },
  tkp: {
    id: 'tkp',
    short: 'TKP',
    name: 'Tes Karakteristik Pribadi',
    questions: 45,
    max: 225,
    passingGrade: 166,
    soloMinutes: 35,
    color: 'emerald',
    scoring: 'Setiap opsi bernilai 1–5, kosong 0',
  },
}

export const SUBTES_ORDER: SubtesId[] = ['twk', 'tiu', 'tkp']

export const SKD = {
  questions: 110,
  minutes: 100,
  max: 550,
} as const

/** How many questions of each topic go into one tryout (order = order of appearance). */
export const BLUEPRINT: { twk: Record<TwkTopic, number>; tiu: Record<TiuTopic, number>; tkp: Record<TkpTopic, number> } = {
  twk: {
    nasionalisme: 6,
    integritas: 6,
    'bela-negara': 6,
    'pilar-negara': 6,
    'bahasa-negara': 6,
  },
  tiu: {
    analogi: 4,
    silogisme: 4,
    analitis: 3,
    berhitung: 4,
    deret: 4,
    'perbandingan-kuantitatif': 3,
    'soal-cerita': 4,
    'figural-analogi': 3,
    'figural-ketidaksamaan': 3,
    'figural-serial': 3,
  },
  tkp: {
    'pelayanan-publik': 8,
    'jejaring-kerja': 8,
    'sosial-budaya': 8,
    tik: 7,
    profesionalisme: 7,
    'anti-radikalisme': 7,
  },
}

/** Fixed packages that split the TWK/TKP banks into non-overlapping sets. */
export const PAKET_COUNT = 4

/** Topics whose questions come from the hand-written bank (the rest of TIU is generated). */
export const BANK_TOPICS: TopicId[] = [
  'nasionalisme',
  'integritas',
  'bela-negara',
  'pilar-negara',
  'bahasa-negara',
  'analogi',
  'pelayanan-publik',
  'jejaring-kerja',
  'sosial-budaya',
  'tik',
  'profesionalisme',
  'anti-radikalisme',
]

export function modeSubtes(mode: TryoutMode): SubtesId[] {
  return mode === 'skd' ? SUBTES_ORDER : [mode]
}

export function modeMinutes(mode: TryoutMode): number {
  return mode === 'skd' ? SKD.minutes : SUBTES[mode].soloMinutes
}

export function modeLabel(mode: TryoutMode): string {
  return mode === 'skd' ? 'SKD Lengkap' : `${SUBTES[mode].short} saja`
}
