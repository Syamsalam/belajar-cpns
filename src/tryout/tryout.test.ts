import { beforeEach, describe, expect, it } from 'vitest'
import { assembleTryout } from './assemble'
import { computeResult } from './result'
import { BLUEPRINT, PAKET_COUNT, SKD } from '../lib/constants'
import type { BankMcq, BankTkp, SubtesContent } from '../content/types'
import type { Question, SubtesId, TkpTopic, TwkTopic } from '../lib/types'
import { finishSession, useSession } from '../store/session'
import { useHistory } from '../store/history'
import { resolveRefs } from '../content'

const ABBR: Record<string, string> = {
  nasionalisme: 'nas',
  integritas: 'int',
  'bela-negara': 'bel',
  'pilar-negara': 'pil',
  'bahasa-negara': 'bhs',
  analogi: 'ana',
  'pelayanan-publik': 'pel',
  'jejaring-kerja': 'jej',
  'sosial-budaya': 'sos',
  tik: 'tik',
  profesionalisme: 'pro',
  'anti-radikalisme': 'rad',
}

function mcq(subtes: 'twk' | 'tiu', topic: TwkTopic | 'analogi', n: number): BankMcq[] {
  return Array.from({ length: n }, (_, i) => ({
    id: `${subtes}-${ABBR[topic]}-${String(i + 1).padStart(3, '0')}`,
    topic,
    stem: `${topic} soal ${i + 1}`,
    options: ['a', 'b', 'c', 'd', 'e'],
    answer: i % 5,
    explanation: ['x', 'y'],
    trickIds: [],
  }))
}

function tkp(topic: TkpTopic, n: number): BankTkp[] {
  return Array.from({ length: n }, (_, i) => ({
    id: `tkp-${ABBR[topic]}-${String(i + 1).padStart(3, '0')}`,
    topic,
    stem: `${topic} situasi ${i + 1}`,
    options: ['a', 'b', 'c', 'd', 'e'],
    scores: [5, 4, 3, 2, 1],
    optionNotes: ['1', '2', '3', '4', '5'],
    explanation: ['x'],
    trickIds: [],
  }))
}

const contents: Record<SubtesId, SubtesContent> = {
  twk: { modules: [], tkp: [], mcq: (Object.keys(BLUEPRINT.twk) as TwkTopic[]).flatMap((t) => mcq('twk', t, 24)) },
  tiu: { modules: [], tkp: [], mcq: mcq('tiu', 'analogi', 40) },
  tkp: { modules: [], mcq: [], tkp: (Object.keys(BLUEPRINT.tkp) as TkpTopic[]).flatMap((t) => tkp(t, BLUEPRINT.tkp[t] * PAKET_COUNT)) },
}

describe('perakitan tryout', () => {
  it('SKD lengkap: 110 soal berurutan TWK → TIU → TKP sesuai blueprint', () => {
    const qs = assembleTryout({ mode: 'skd', paket: 1, seed: 0, contents })
    expect(qs).toHaveLength(SKD.questions)
    expect(qs.slice(0, 30).every((q) => q.subtes === 'twk')).toBe(true)
    expect(qs.slice(30, 65).every((q) => q.subtes === 'tiu')).toBe(true)
    expect(qs.slice(65).every((q) => q.subtes === 'tkp')).toBe(true)
    for (const subtes of ['twk', 'tiu', 'tkp'] as const)
      for (const [topic, n] of Object.entries(BLUEPRINT[subtes])) expect(qs.filter((q) => q.topic === topic), topic).toHaveLength(n)
    expect(new Set(qs.map((q) => q.id)).size).toBe(110)
  })

  it('paket 1–4 deterministik dan tidak saling tumpang tindih untuk soal bank', () => {
    const pakets = [1, 2, 3, 4].map((p) => assembleTryout({ mode: 'skd', paket: p, seed: 0, contents }))
    expect(assembleTryout({ mode: 'skd', paket: 2, seed: 99, contents }).map((q) => q.id)).toEqual(pakets[1].map((q) => q.id))
    const bankIds = pakets.map((qs) => qs.filter((q) => q.source === 'bank').map((q) => q.id))
    const all = bankIds.flat()
    expect(new Set(all).size).toBe(all.length)
    // Generated TIU questions also differ between packages.
    const gen = pakets.map((qs) => qs.filter((q) => q.source === 'generator').map((q) => q.stem).join('|'))
    expect(new Set(gen).size).toBe(4)
  })

  it('paket acak mendahulukan soal yang belum pernah dilihat', () => {
    const seen: Record<string, number> = {}
    contents.twk.mcq.filter((q) => q.topic === 'nasionalisme').slice(0, 18).forEach((q) => (seen[q.id] = 3))
    const qs = assembleTryout({ mode: 'twk', paket: 0, seed: 1234, contents, seen })
    const nas = qs.filter((q) => q.topic === 'nasionalisme')
    expect(nas).toHaveLength(6)
    nas.forEach((q) => expect(seen[q.id], q.id).toBeUndefined())
  })

  it('mode per subtes hanya berisi subtes itu', () => {
    const qs = assembleTryout({ mode: 'tkp', paket: 3, seed: 0, contents })
    expect(qs).toHaveLength(45)
    expect(qs.every((q) => q.subtes === 'tkp')).toBe(true)
  })
})

describe('penilaian', () => {
  const qs = assembleTryout({ mode: 'skd', paket: 1, seed: 0, contents })
  const base = { id: 'r1', mode: 'skd' as const, paket: 1, questions: qs, flags: qs.map(() => false), startedAt: 0, finishedAt: 60_000, durationSec: 6000, autoSubmitted: false }

  it('semua benar = 550 dan lulus', () => {
    const answers = qs.map((q) => (q.subtes === 'tkp' ? q.scores!.indexOf(5) : q.answer!))
    const r = computeResult({ ...base, answers })
    expect(r.total).toBe(550)
    expect(r.totalMax).toBe(550)
    expect(r.scores.map((s) => s.score)).toEqual([150, 175, 225])
    expect(r.passed).toBe(true)
    expect(r.usedSec).toBe(60)
  })

  it('kosong = 0; TKP salah tetap dapat poin 1', () => {
    const blank = computeResult({ ...base, answers: qs.map(() => null) })
    expect(blank.total).toBe(0)
    expect(blank.passed).toBe(false)
    const worst = computeResult({ ...base, answers: qs.map((q) => (q.subtes === 'tkp' ? q.scores!.indexOf(1) : (q.answer! + 1) % 5)) })
    expect(worst.scores.find((s) => s.subtes === 'tkp')!.score).toBe(45)
    expect(worst.scores.find((s) => s.subtes === 'twk')!.score).toBe(0)
  })

  it('passing grade per subtes: TWK 65, TIU 80, TKP 166', () => {
    // Exactly 13 TWK right (65), 16 TIU right (80), TKP: 31×4 + 14×3 = 166.
    let twk = 0
    let tiu = 0
    let tkpN = 0
    const answers = qs.map((q) => {
      if (q.subtes === 'twk') return twk++ < 13 ? q.answer! : (q.answer! + 1) % 5
      if (q.subtes === 'tiu') return tiu++ < 16 ? q.answer! : (q.answer! + 1) % 5
      return q.scores!.indexOf(tkpN++ < 31 ? 4 : 3)
    })
    const r = computeResult({ ...base, answers })
    expect(r.scores.map((s) => [s.score, s.passed])).toEqual([
      [65, true],
      [80, true],
      [166, true],
    ])
    const oneLess = answers.slice()
    oneLess[0] = (qs[0].answer! + 1) % 5
    expect(computeResult({ ...base, answers: oneLess }).passed).toBe(false)
  })

  it('statistik topik menjumlahkan poin dengan benar', () => {
    const answers = qs.map((q) => (q.subtes === 'tkp' ? q.scores!.indexOf(5) : q.answer!))
    const r = computeResult({ ...base, answers })
    const nas = r.topicStats.find((t) => t.topic === 'nasionalisme')!
    expect(nas).toMatchObject({ total: 6, earned: 30, max: 30 })
    expect(r.topicStats.reduce((s, t) => s + t.earned, 0)).toBe(550)
  })

  it('refs bisa dibangun ulang menjadi soal yang sama', () => {
    const r = computeResult({ ...base, answers: qs.map(() => null) })
    const rebuilt = resolveRefs(r.refs, contents) as Question[]
    expect(rebuilt.map((q) => q.id)).toEqual(qs.map((q) => q.id))
    expect(rebuilt.map((q) => q.stem)).toEqual(qs.map((q) => q.stem))
  })
})

describe('sesi tryout', () => {
  beforeEach(() => {
    useSession.getState().clear()
    useHistory.getState().clear()
  })

  it('mulai → jawab → ragu → selesai menyimpan hasil ke riwayat', () => {
    const qs = assembleTryout({ mode: 'twk', paket: 1, seed: 0, contents })
    useSession.getState().start({ mode: 'twk', paket: 1, questions: qs, durationSec: 1500, now: 1_000 })
    const s = useSession.getState()
    s.select(0, qs[0].answer!)
    s.select(1, (qs[1].answer! + 1) % 5)
    s.toggleFlag(1)
    s.go(5)
    expect(useSession.getState().session!.current).toBe(5)
    expect(useSession.getState().session!.endsAt).toBe(1_000 + 1_500_000)
    const r = finishSession(false, 61_000)!
    expect(r.scores[0]).toMatchObject({ subtes: 'twk', score: 5, answered: 2, correct: 1 })
    expect(r.flags[1]).toBe(true)
    expect(r.usedSec).toBe(60)
    expect(useSession.getState().session).toBeNull()
    expect(useHistory.getState().results.map((x) => x.id)).toEqual([r.id])
  })

  it('waktu terpakai tidak melebihi durasi saat auto-submit', () => {
    const qs = assembleTryout({ mode: 'tkp', paket: 1, seed: 0, contents })
    useSession.getState().start({ mode: 'tkp', paket: 1, questions: qs, durationSec: 60, now: 0 })
    const r = finishSession(true, 10 * 60_000)!
    expect(r.usedSec).toBe(60)
    expect(r.autoSubmitted).toBe(true)
  })
})
