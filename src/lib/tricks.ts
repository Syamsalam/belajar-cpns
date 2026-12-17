import type { SubtesContent } from '../content/types'

export type TrickTitles = Map<string, string>

/** trickId → title, from the loaded modules of a subtes. */
export function trickTitles(content: SubtesContent | undefined): TrickTitles {
  const map: TrickTitles = new Map()
  content?.modules.forEach((m) => m.tricks.forEach((t) => map.set(t.id, t.title)))
  return map
}
