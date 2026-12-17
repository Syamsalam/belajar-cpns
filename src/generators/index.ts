import { createRng, hashSeed } from '../lib/rng'
import type { Rng } from '../lib/rng'
import type { Question, TiuTopic, TopicId } from '../lib/types'
import { generateAnalitis } from './analitis'
import { generateBerhitung } from './berhitung'
import { generateDeret } from './deret'
import { generateFiguralAnalogi, generateFiguralKetidaksamaan, generateFiguralSerial } from './figural'
import { generatePerbandinganKuantitatif } from './perbandinganKuantitatif'
import { generateSilogisme } from './silogisme'
import { generateSoalCerita } from './soalCerita'

export type GeneratedTopic = Exclude<TiuTopic, 'analogi'>

export const GENERATORS: Record<GeneratedTopic, (rng: Rng, seed: number) => Question> = {
  silogisme: generateSilogisme,
  analitis: generateAnalitis,
  berhitung: generateBerhitung,
  deret: generateDeret,
  'perbandingan-kuantitatif': generatePerbandinganKuantitatif,
  'soal-cerita': generateSoalCerita,
  'figural-analogi': generateFiguralAnalogi,
  'figural-ketidaksamaan': generateFiguralKetidaksamaan,
  'figural-serial': generateFiguralSerial,
}

export const GENERATED_TOPICS = Object.keys(GENERATORS) as GeneratedTopic[]

export function isGeneratedTopic(topic: TopicId): topic is GeneratedTopic {
  return topic in GENERATORS
}

/** Deterministic: the same topic and seed always give the same question. */
export function generate(topic: GeneratedTopic, seed: number): Question {
  return GENERATORS[topic](createRng(hashSeed(topic, seed)), seed)
}
