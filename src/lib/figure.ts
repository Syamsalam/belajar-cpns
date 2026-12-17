import type { FigureElement, FigureSpec, ShapeKind } from './types'

/**
 * Figure geometry shared by the SVG renderer and the figural generators.
 * Shapes are defined in a local unit space (radius 1, y pointing down) and
 * transformed to the 100×100 figure box: mirror → scale → rotate → translate.
 */

type Pt = [number, number]

export const SHAPE_POLYGONS: Partial<Record<ShapeKind, Pt[]>> = {
  square: [
    [-0.8, -0.8],
    [0.8, -0.8],
    [0.8, 0.8],
    [-0.8, 0.8],
  ],
  diamond: [
    [0, -1],
    [1, 0],
    [0, 1],
    [-1, 0],
  ],
  triangle: regular(3),
  pentagon: regular(5),
  hexagon: regular(6),
  star: star(),
  arrow: [
    [0, -1],
    [0.65, -0.3],
    [0.22, -0.3],
    [0.22, 1],
    [-0.22, 1],
    [-0.22, -0.3],
    [-0.65, -0.3],
  ],
  cross: [
    [-0.3, -1],
    [0.3, -1],
    [0.3, -0.3],
    [1, -0.3],
    [1, 0.3],
    [0.3, 0.3],
    [0.3, 1],
    [-0.3, 1],
    [-0.3, 0.3],
    [-1, 0.3],
    [-1, -0.3],
    [-0.3, -0.3],
  ],
  'glyph-f': [
    [-0.6, -1],
    [0.7, -1],
    [0.7, -0.6],
    [-0.2, -0.6],
    [-0.2, -0.2],
    [0.45, -0.2],
    [0.45, 0.2],
    [-0.2, 0.2],
    [-0.2, 1],
    [-0.6, 1],
  ],
  'glyph-l': [
    [-0.6, -1],
    [-0.2, -1],
    [-0.2, 0.6],
    [0.7, 0.6],
    [0.7, 1],
    [-0.6, 1],
  ],
  'glyph-flag': [
    [-0.6, -1],
    [-0.35, -1],
    [-0.35, -0.95],
    [0.8, -0.55],
    [-0.35, -0.15],
    [-0.35, 1],
    [-0.6, 1],
  ],
  'glyph-s': [
    [-0.3, -0.6],
    [0.9, -0.6],
    [0.9, 0],
    [0.3, 0],
    [0.3, 0.6],
    [-0.9, 0.6],
    [-0.9, 0],
    [-0.3, 0],
  ],
}

function regular(n: number): Pt[] {
  return Array.from({ length: n }, (_, i) => {
    const a = -Math.PI / 2 + (i * 2 * Math.PI) / n
    return [Math.cos(a), Math.sin(a)] as Pt
  })
}

function star(): Pt[] {
  return Array.from({ length: 10 }, (_, i) => {
    const r = i % 2 === 0 ? 1 : 0.42
    const a = -Math.PI / 2 + (i * Math.PI) / 5
    return [r * Math.cos(a), r * Math.sin(a)] as Pt
  })
}

/** How a shape's appearance repeats: rotation period and whether a horizontal mirror changes it. */
const SYMMETRY: Record<ShapeKind, { period: number; chiral: boolean }> = {
  circle: { period: 360, chiral: false },
  dot: { period: 360, chiral: false },
  square: { period: 90, chiral: false },
  diamond: { period: 90, chiral: false },
  cross: { period: 90, chiral: false },
  triangle: { period: 120, chiral: false },
  pentagon: { period: 72, chiral: false },
  hexagon: { period: 60, chiral: false },
  star: { period: 72, chiral: false },
  arrow: { period: 360, chiral: false },
  'glyph-f': { period: 360, chiral: true },
  'glyph-l': { period: 360, chiral: true },
  'glyph-flag': { period: 360, chiral: true },
  'glyph-s': { period: 180, chiral: true },
}

export function isChiral(shape: ShapeKind): boolean {
  return SYMMETRY[shape].chiral
}

const mod = (a: number, m: number) => ((a % m) + m) % m

/** Transforms a local point of an element into the 100×100 figure box. */
export function toFigure(el: FigureElement, [px, py]: Pt): Pt {
  const lx = (el.mirror ? -px : px) * (el.size / 2)
  const ly = py * (el.size / 2)
  const t = (el.rotation * Math.PI) / 180
  const c = Math.cos(t)
  const s = Math.sin(t)
  return [el.x + lx * c - ly * s, el.y + lx * s + ly * c]
}

export function elementPolygon(el: FigureElement): Pt[] | null {
  const poly = SHAPE_POLYGONS[el.shape]
  return poly ? poly.map((p) => toFigure(el, p)) : null
}

/** Clip polygon covering the local left half (x ≤ 0) of an element, for `half` fills. */
export function halfClipPolygon(el: FigureElement): Pt[] {
  return (
    [
      [-1.2, -1.2],
      [0, -1.2],
      [0, 1.2],
      [-1.2, 1.2],
    ] as Pt[]
  ).map((p) => toFigure(el, p))
}

/** Rotates a whole figure clockwise around its centre (50, 50). */
export function rotateFigure(spec: FigureSpec, deg: number): FigureSpec {
  const t = (deg * Math.PI) / 180
  const c = Math.cos(t)
  const s = Math.sin(t)
  return {
    ...spec,
    elements: spec.elements.map((el) => {
      const dx = el.x - 50
      const dy = el.y - 50
      return { ...el, x: round(50 + dx * c - dy * s), y: round(50 + dx * s + dy * c), rotation: mod(el.rotation + deg, 360) }
    }),
  }
}

/** Mirrors a whole figure horizontally (left ↔ right). */
export function mirrorFigure(spec: FigureSpec): FigureSpec {
  return {
    ...spec,
    elements: spec.elements.map((el) => ({ ...el, x: round(100 - el.x), mirror: !el.mirror, rotation: mod(-el.rotation, 360) })),
  }
}

/** Swaps solid ↔ outline fills (hatch/half stay as they are). */
export function swapFill(spec: FigureSpec): FigureSpec {
  return {
    ...spec,
    elements: spec.elements.map((el) =>
      el.shape === 'dot' ? el : { ...el, fill: el.fill === 'solid' ? 'none' : el.fill === 'none' ? 'solid' : el.fill },
    ),
  }
}

export function scaleFigure(spec: FigureSpec, factor: number): FigureSpec {
  return {
    ...spec,
    elements: spec.elements.map((el) => ({
      ...el,
      x: round(50 + (el.x - 50) * factor),
      y: round(50 + (el.y - 50) * factor),
      size: round(el.size * factor),
    })),
  }
}

function round(n: number): number {
  return Math.round(n * 100) / 100
}

/** Canonical key of one element: two elements with the same key look identical. */
export function elementKey(el: FigureElement): string {
  const sym = SYMMETRY[el.shape]
  const rotation = el.rotation
  if (el.fill === 'half') {
    // A mirrored half-filled shape equals the same shape turned 180°.
    const r = el.mirror ? rotation + 180 : rotation
    return [el.shape, Math.round(el.x), Math.round(el.y), Math.round(el.size), mod(Math.round(r), 360), 'm0', el.fill].join('|')
  }
  const mirror = sym.chiral && !!el.mirror
  const rot = el.shape === 'circle' || el.shape === 'dot' ? 0 : mod(Math.round(rotation), sym.period)
  const fill = el.shape === 'dot' ? 'solid' : el.fill
  return [el.shape, Math.round(el.x), Math.round(el.y), Math.round(el.size), rot, mirror ? 'm1' : 'm0', fill].join('|')
}

/** Canonical key of a figure (order-independent). */
export function figureKey(spec: FigureSpec): string {
  return spec.elements.map(elementKey).sort().join(';') + `#${spec.frame ?? 'none'}`
}

export function sameFigure(a: FigureSpec, b: FigureSpec): boolean {
  return figureKey(a) === figureKey(b)
}

/** True if `b` equals `a` turned by some multiple of 45°. */
export function sameUpToRotation(a: FigureSpec, b: FigureSpec): boolean {
  const target = figureKey(b)
  for (let deg = 0; deg < 360; deg += 45) if (figureKey(rotateFigure(a, deg)) === target) return true
  return false
}
