export type SubtesId = 'twk' | 'tiu' | 'tkp'

export type TwkTopic = 'nasionalisme' | 'integritas' | 'bela-negara' | 'pilar-negara' | 'bahasa-negara'

export type TiuTopic =
  | 'analogi'
  | 'silogisme'
  | 'analitis'
  | 'berhitung'
  | 'deret'
  | 'perbandingan-kuantitatif'
  | 'soal-cerita'
  | 'figural-analogi'
  | 'figural-ketidaksamaan'
  | 'figural-serial'

export type TkpTopic =
  | 'pelayanan-publik'
  | 'jejaring-kerja'
  | 'sosial-budaya'
  | 'tik'
  | 'profesionalisme'
  | 'anti-radikalisme'

export type TopicId = TwkTopic | TiuTopic | TkpTopic

/** Strategy modules that are not tied to a single question topic. */
export type StrategyModuleId = 'twk-strategi' | 'tiu-strategi' | 'tkp-pola-5-poin'

export type ModuleId = TopicId | StrategyModuleId

/** Shapes available to the figural renderer. Asymmetric glyphs (F, L, flag, S) make mirror images detectable. */
export type ShapeKind =
  | 'circle'
  | 'square'
  | 'triangle'
  | 'diamond'
  | 'pentagon'
  | 'hexagon'
  | 'star'
  | 'arrow'
  | 'cross'
  | 'glyph-f'
  | 'glyph-l'
  | 'glyph-flag'
  | 'glyph-s'
  | 'dot'

export type FillKind = 'none' | 'solid' | 'hatch' | 'half'

export interface FigureElement {
  shape: ShapeKind
  /** Centre in a 100×100 box. */
  x: number
  y: number
  /** Bounding size (roughly the diameter) in the 100×100 box. */
  size: number
  /** Clockwise rotation in degrees. */
  rotation: number
  fill: FillKind
  /** Horizontal mirror applied before rotation. */
  mirror?: boolean
}

export interface FigureSpec {
  elements: FigureElement[]
  frame?: 'square' | 'circle' | 'none'
}

/** One step of a worked solution, used for step-by-step reveal and for pembahasan. */
export interface Step {
  text: string
  /** Trick referenced by this step (`moduleId:slug`). */
  trickId?: string
  /** Option indices that are crossed out from this step onwards. */
  eliminate?: number[]
  /** Reveals the correct option (TWK/TIU) at this step. */
  answer?: number
  /** Reveals TKP scores for all options at this step. */
  revealScores?: boolean
}

export interface Question {
  id: string
  subtes: SubtesId
  topic: TopicId
  stem: string
  /** Figures shown in the stem (figural). `null` renders a "?" box. */
  stemFigures?: (FigureSpec | null)[]
  /** How stem figures are laid out: a series (f1 f2 f3 f4 ?) or an analogy (A : B = C : ?). */
  figureLayout?: 'series' | 'analogy'
  /** Option texts (always 5). For figural questions these are empty labels. */
  options: string[]
  /** When present, options are rendered as figures. */
  optionFigures?: FigureSpec[]
  /** Correct option index (TWK/TIU). */
  answer?: number
  /** TKP score (1–5) for each option, aligned with `options`. */
  scores?: number[]
  /** TKP: why each option gets its score. */
  optionNotes?: string[]
  /** Pembahasan, one paragraph per step. */
  explanation: string[]
  /** Rich steps (eliminations/answer reveal) for step-by-step walkthroughs. */
  steps?: Step[]
  trickIds: string[]
  source: 'bank' | 'generator'
  /** Generator seed, for reproducibility. */
  seed?: number
}

export type AnswerValue = number | null

export interface SubtesScore {
  subtes: SubtesId
  score: number
  max: number
  passingGrade: number
  passed: boolean
  answered: number
  total: number
  correct: number
}

export interface TopicStat {
  topic: TopicId
  subtes: SubtesId
  total: number
  /** TWK/TIU: number correct. TKP: sum of points. */
  earned: number
  /** TWK/TIU: total * 5. TKP: total * 5. */
  max: number
}

export type TryoutMode = 'skd' | 'twk' | 'tiu' | 'tkp'

/** Compact pointer to a question: bank questions by id, generated ones by topic + seed. */
export type QuestionRef = { kind: 'bank'; id: string } | { kind: 'gen'; topic: TiuTopic; seed: number }

export interface TryoutResult {
  id: string
  mode: TryoutMode
  /** 1–4 for fixed packages, 0 for a random package. */
  paket: number
  startedAt: number
  finishedAt: number
  durationSec: number
  usedSec: number
  autoSubmitted: boolean
  /** Questions are stored as refs (and rebuilt for review) to keep localStorage small. */
  refs: QuestionRef[]
  /** Topic of each question, so stats survive even if content changes. */
  topics: TopicId[]
  answers: AnswerValue[]
  flags: boolean[]
  /** Points earned per question. */
  points: number[]
  scores: SubtesScore[]
  total: number
  totalMax: number
  /** True when every subtes in the tryout meets its passing grade. */
  passed: boolean
  topicStats: TopicStat[]
}
