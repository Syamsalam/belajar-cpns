import { describe, expect, it } from 'vitest'
import { MODULES, MODULE_BY_ID } from './meta'
import { ALL_TRICK_IDS, TRICK_REGISTRY, trickIdsOf } from './trickIds'
import type { BankMcq, BankTkp, ExampleMcq, ExampleTkp, ModuleContent } from './types'
import type { ModuleId, SubtesId } from '../lib/types'
import { isGeneratedTopic } from '../generators'

type Files<T> = Record<string, T>

const moduleFiles: Record<SubtesId, Files<ModuleContent>> = {
  twk: import.meta.glob<ModuleContent>('./twk/modules/*.ts', { eager: true, import: 'default' }),
  tiu: import.meta.glob<ModuleContent>('./tiu/modules/*.ts', { eager: true, import: 'default' }),
  tkp: import.meta.glob<ModuleContent>('./tkp/modules/*.ts', { eager: true, import: 'default' }),
}
const mcqFiles: Files<BankMcq[]> = {
  ...import.meta.glob<BankMcq[]>('./twk/bank/*.ts', { eager: true, import: 'default' }),
  ...import.meta.glob<BankMcq[]>('./tiu/bank/*.ts', { eager: true, import: 'default' }),
}
const tkpFiles: Files<BankTkp[]> = import.meta.glob<BankTkp[]>('./tkp/bank/*.ts', { eager: true, import: 'default' })

const baseName = (p: string) => p.split('/').pop()!.replace(/\.ts$/, '')
const norm = (s: string) => s.trim().toLowerCase().replace(/\s+/g, ' ')

/** Minimum bank size per topic (standar: 4 non-overlapping packages). */
const TARGETS: Record<string, number> = {
  nasionalisme: 24,
  integritas: 24,
  'bela-negara': 24,
  'pilar-negara': 24,
  'bahasa-negara': 24,
  analogi: 40,
  'pelayanan-publik': 32,
  'jejaring-kerja': 32,
  'sosial-budaya': 32,
  tik: 28,
  profesionalisme: 28,
  'anti-radikalisme': 28,
}

const BANNED_OPTION = /^(semua|tidak ada)\s+(jawaban|pilihan|opsi)\b/i

function subtesTricks(subtes: SubtesId): Set<string> {
  return new Set(MODULES.filter((m) => m.subtes === subtes).flatMap((m) => trickIdsOf(m.id)))
}

function expectFiveDistinctOptions(options: string[], where: string) {
  expect(options, `${where}: harus 5 opsi`).toHaveLength(5)
  for (const o of options) {
    expect(typeof o === 'string' && o.trim().length > 0, `${where}: opsi kosong`).toBe(true)
    expect(BANNED_OPTION.test(o.trim()), `${where}: hindari opsi "${o}"`).toBe(false)
  }
  expect(new Set(options.map(norm)).size, `${where}: opsi kembar`).toBe(5)
}

function expectBalancedPositions(positions: number[], where: string) {
  const n = positions.length
  const counts = [0, 1, 2, 3, 4].map((i) => positions.filter((p) => p === i).length)
  const min = Math.floor(n * 0.08)
  const max = Math.ceil(n * 0.32)
  for (const [i, c] of counts.entries()) {
    expect(c, `${where}: posisi ${'ABCDE'[i]} dipakai ${c}× dari ${n} (harus ${min}–${max}); sebaran = ${counts.join('/')}`).toBeGreaterThanOrEqual(min)
    expect(c, `${where}: posisi ${'ABCDE'[i]} dipakai ${c}× dari ${n} (harus ${min}–${max}); sebaran = ${counts.join('/')}`).toBeLessThanOrEqual(max)
  }
}

function checkExampleQuestion(q: ExampleMcq | ExampleTkp, where: string) {
  expect(q.stem.trim().length, `${where}: stem kosong`).toBeGreaterThan(10)
  expectFiveDistinctOptions(q.options, where)
  if (q.kind === 'mcq') {
    expect(Number.isInteger(q.answer) && q.answer >= 0 && q.answer <= 4, `${where}: answer 0–4`).toBe(true)
  } else {
    expect([...q.scores].sort(), `${where}: scores harus permutasi 1–5`).toEqual([1, 2, 3, 4, 5])
    expect(q.optionNotes, `${where}: optionNotes 5`).toHaveLength(5)
    q.optionNotes.forEach((n) => expect(n.trim().length, `${where}: optionNote kosong`).toBeGreaterThan(5))
  }
}

for (const subtes of ['twk', 'tiu', 'tkp'] as SubtesId[]) {
  describe(`${subtes} modules`, () => {
    const files = moduleFiles[subtes]
    const seenExampleIds = new Set<string>()

    for (const [path, mod] of Object.entries(files)) {
      describe(`${subtes} module ${baseName(path)}`, () => {
        it('id cocok dengan nama file & meta', () => {
          expect(mod.id).toBe(baseName(path) === 'strategi' ? `${subtes}-strategi` : baseName(path) === 'pola-5-poin' ? 'tkp-pola-5-poin' : baseName(path))
          expect(MODULE_BY_ID[mod.id], `modul ${mod.id} tidak ada di meta`).toBeDefined()
          expect(MODULE_BY_ID[mod.id].subtes).toBe(subtes)
        })

        it('intro 1–3 paragraf', () => {
          expect(mod.intro.length).toBeGreaterThanOrEqual(1)
          expect(mod.intro.length).toBeLessThanOrEqual(3)
          mod.intro.forEach((p) => expect(p.trim().length).toBeGreaterThan(30))
        })

        it('trik sama persis dengan registry', () => {
          const ids = mod.tricks.map((t) => t.id)
          expect(new Set(ids).size, 'id trik kembar').toBe(ids.length)
          expect([...ids].sort()).toEqual(trickIdsOf(mod.id).sort())
          for (const t of mod.tricks) {
            expect(t.title.trim().length, `${t.id}: title`).toBeGreaterThan(3)
            expect(t.summary.trim().length, `${t.id}: summary`).toBeGreaterThan(20)
            t.points?.forEach((p) => expect(p.trim().length, `${t.id}: point kosong`).toBeGreaterThan(2))
          }
        })

        it('contoh & penerapan valid', () => {
          expect(mod.examples.length, 'minimal 2 contoh').toBeGreaterThanOrEqual(2)
          for (const ex of mod.examples) {
            const where = `${mod.id}/${ex.id}`
            expect(seenExampleIds.has(ex.id), `${where}: id contoh kembar`).toBe(false)
            seenExampleIds.add(ex.id)
            expect(ex.title.trim().length, `${where}: title`).toBeGreaterThan(3)
            if (ex.generated) {
              expect(subtes, `${where}: generated hanya untuk TIU`).toBe('tiu')
              expect(Number.isInteger(ex.generated.seed)).toBe(true)
              expect(isGeneratedTopic(ex.generated.topic), `${where}: tidak ada generator untuk ${ex.generated.topic}`).toBe(true)
              continue
            }
            expect(ex.question, `${where}: butuh question atau generated`).toBeDefined()
            const q = ex.question!
            checkExampleQuestion(q, where)
            const steps = ex.steps ?? []
            expect(steps.length, `${where}: minimal 2 langkah`).toBeGreaterThanOrEqual(2)
            for (const s of steps) {
              expect(s.text.trim().length, `${where}: langkah kosong`).toBeGreaterThan(5)
              if (s.trickId) expect(ALL_TRICK_IDS.has(s.trickId), `${where}: trickId ${s.trickId} tidak dikenal`).toBe(true)
              s.eliminate?.forEach((i) => {
                expect(i >= 0 && i <= 4, `${where}: eliminate ${i}`).toBe(true)
                if (q.kind === 'mcq') expect(i, `${where}: jawaban benar tidak boleh dicoret`).not.toBe(q.answer)
              })
            }
            if (q.kind === 'mcq') {
              expect(steps.some((s) => s.answer === q.answer), `${where}: harus ada langkah yang membuka jawaban (answer=${q.answer})`).toBe(true)
              steps.forEach((s) => s.answer === undefined || expect(s.answer, `${where}: answer langkah salah`).toBe(q.answer))
            } else {
              expect(steps.some((s) => s.revealScores), `${where}: harus ada langkah revealScores`).toBe(true)
            }
          }
        })

        it('video YouTube valid', () => {
          for (const v of mod.videos ?? []) {
            expect(v.url).toMatch(/^https:\/\/(www\.)?(youtube\.com\/watch\?v=|youtu\.be\/)[\w-]{6,}/)
            expect(v.title.trim().length).toBeGreaterThan(3)
          }
        })
      })
    }
  })
}

describe('bank pilihan ganda (twk/tiu)', () => {
  const seenIds = new Set<string>()
  const seenStems = new Set<string>()
  for (const [path, items] of Object.entries(mcqFiles)) {
    const topic = baseName(path)
    const subtes: SubtesId = path.includes('/twk/') ? 'twk' : 'tiu'
    const allowed = subtesTricks(subtes)
    describe(`${subtes} bank ${topic}`, () => {
      it('skema tiap soal', () => {
        for (const q of items) {
          const where = `${q.id}`
          expect(q.id, `${where}: format id`).toMatch(new RegExp(`^${subtes}-[a-z]+-\\d{3}$`))
          expect(seenIds.has(q.id), `${where}: id kembar`).toBe(false)
          seenIds.add(q.id)
          expect(q.topic, `${where}: topic harus ${topic}`).toBe(topic)
          expect(q.stem.trim().length, `${where}: stem`).toBeGreaterThan(15)
          expect(seenStems.has(norm(q.stem)), `${where}: stem kembar`).toBe(false)
          seenStems.add(norm(q.stem))
          expectFiveDistinctOptions(q.options, where)
          expect(Number.isInteger(q.answer) && q.answer >= 0 && q.answer <= 4, `${where}: answer`).toBe(true)
          expect(q.explanation.length, `${where}: pembahasan 2–5 langkah`).toBeGreaterThanOrEqual(2)
          expect(q.explanation.length, `${where}: pembahasan 2–5 langkah`).toBeLessThanOrEqual(5)
          q.explanation.forEach((e) => expect(e.trim().length, `${where}: langkah kosong`).toBeGreaterThan(10))
          expect(q.trickIds.length, `${where}: trickIds`).toBeGreaterThanOrEqual(1)
          q.trickIds.forEach((t) => expect(allowed.has(t), `${where}: trickId ${t} bukan milik ${subtes}`).toBe(true))
        }
      })

      it('jumlah soal sesuai target', () => {
        expect(items.length, `${topic}: target ${TARGETS[topic]}`).toBeGreaterThanOrEqual(TARGETS[topic] ?? 1)
      })

      it('posisi kunci tersebar', () => {
        expectBalancedPositions(items.map((q) => q.answer), `${subtes}/${topic}`)
      })
    })
  }
})

describe('bank tkp', () => {
  const seenIds = new Set<string>()
  const seenStems = new Set<string>()
  const allowed = subtesTricks('tkp')
  for (const [path, items] of Object.entries(tkpFiles)) {
    const topic = baseName(path)
    describe(`tkp bank ${topic}`, () => {
      it('skema tiap soal', () => {
        for (const q of items) {
          const where = q.id
          expect(q.id, `${where}: format id`).toMatch(/^tkp-[a-z]+-\d{3}$/)
          expect(seenIds.has(q.id), `${where}: id kembar`).toBe(false)
          seenIds.add(q.id)
          expect(q.topic, `${where}: topic harus ${topic}`).toBe(topic)
          expect(q.stem.trim().length, `${where}: stem`).toBeGreaterThan(30)
          expect(seenStems.has(norm(q.stem)), `${where}: stem kembar`).toBe(false)
          seenStems.add(norm(q.stem))
          expectFiveDistinctOptions(q.options, where)
          expect([...q.scores].sort(), `${where}: scores permutasi 1–5`).toEqual([1, 2, 3, 4, 5])
          expect(q.optionNotes, `${where}: optionNotes`).toHaveLength(5)
          q.optionNotes.forEach((n) => expect(n.trim().length, `${where}: optionNote`).toBeGreaterThan(10))
          expect(q.explanation.length, `${where}: explanation 1–3`).toBeGreaterThanOrEqual(1)
          expect(q.explanation.length, `${where}: explanation 1–3`).toBeLessThanOrEqual(3)
          expect(q.trickIds.length, `${where}: trickIds`).toBeGreaterThanOrEqual(1)
          q.trickIds.forEach((t) => expect(allowed.has(t), `${where}: trickId ${t}`).toBe(true))
        }
      })

      it('jumlah soal sesuai target', () => {
        expect(items.length, `${topic}: target ${TARGETS[topic]}`).toBeGreaterThanOrEqual(TARGETS[topic] ?? 1)
      })

      it('posisi skor 5 tersebar', () => {
        expectBalancedPositions(items.map((q) => q.scores.indexOf(5)), `tkp/${topic}`)
      })

      it('opsi terpanjang tidak selalu bernilai 5', () => {
        const longestIsBest = items.filter((q) => {
          const lens = q.options.map((o) => o.length)
          return lens.indexOf(Math.max(...lens)) === q.scores.indexOf(5)
        }).length
        expect(longestIsBest / Math.max(1, items.length), `${topic}: ${longestIsBest}/${items.length} soal opsi terpanjang = skor 5 (maks 60%)`).toBeLessThanOrEqual(0.6)
      })
    })
  }
})

describe('cakupan konten', () => {
  it('setiap modul di meta punya konten', () => {
    const have = new Set(Object.values(moduleFiles).flatMap((f) => Object.values(f).map((m) => m.id)))
    const missing = MODULES.map((m) => m.id).filter((id) => !have.has(id))
    expect(missing, 'modul belum ditulis').toEqual([])
  })

  it('registry trik hanya untuk modul yang ada', () => {
    for (const id of Object.keys(TRICK_REGISTRY)) expect(MODULE_BY_ID[id as ModuleId]).toBeDefined()
  })

  it('setiap topik bank memenuhi target', () => {
    const counts: Record<string, number> = {}
    for (const [p, items] of Object.entries({ ...mcqFiles, ...tkpFiles })) counts[baseName(p)] = (items as unknown[]).length
    const short = Object.entries(TARGETS)
      .filter(([t, n]) => (counts[t] ?? 0) < n)
      .map(([t, n]) => `${t}: ${counts[t] ?? 0}/${n}`)
    expect(short, 'bank belum lengkap').toEqual([])
  })
})
