/**
 * Geometry of the shapes that soften the change between two sections.
 * Everything leans like the pieces of the Lecabe symbol. The canvas is wider
 * than any screen and stays centred, so shapes never stretch.
 */
export const CANVAS_WIDTH = 3200
export const CANVAS_HEIGHT = 120

/** Slope of the symbol's diagonal, in horizontal pixels per vertical pixel. */
const DIAGONAL_SLOPE = 0.82
/** Slope of the notch cut in the symbol's block. */
const BLOCK_SLOPE = -0.18

export interface DividerShape {
  color: string
  path: string
  /** How far the shape travels while the section arrives; 0 keeps it still. */
  depth: number
}

/** From `x` on, the edge of the plane sits at height `y`. */
interface Edge {
  x: number
  y: number
}

const toPath = (points: [number, number][]): string =>
  `M${points.map(([x, y]) => `${Math.round(x)} ${Math.round(y)}`).join('L')}Z`

const plane = (edges: Edge[], startY: number, slope: number): string => {
  const points: [number, number][] = [
    [-200, CANVAS_HEIGHT + 80],
    [-200, startY]
  ]
  let y = startY
  edges.forEach(edge => {
    points.push([edge.x + slope * (CANVAS_HEIGHT - y), y])
    points.push([edge.x + slope * (CANVAS_HEIGHT - edge.y), edge.y])
    y = edge.y
  })
  points.push([CANVAS_WIDTH + 200, y], [CANVAS_WIDTH + 200, CANVAS_HEIGHT + 80])
  return toPath(points)
}

interface StepsOptions {
  color: string
  every: number
  heights: number[]
  offset: number
  startY: number
  depth: number
}

/** A plane whose top edge climbs and falls in slanted steps of equal width. */
export const slantedSteps = ({
  color,
  every,
  heights,
  offset,
  startY,
  depth
}: StepsOptions): DividerShape => {
  const count = Math.floor(CANVAS_WIDTH / every) + 2
  const edges = Array.from({ length: count }, (_, index) => {
    const step = index - 1
    const height = heights[(step + heights.length) % heights.length]
    return { x: offset + every * step, y: height }
  })
  return { color, depth, path: plane(edges, startY, DIAGONAL_SLOPE) }
}

interface BlocksOptions {
  color: string
  positions: number[]
  heights: number[]
  offset: number
  depth: number
}

const BLOCK_PATTERN_WIDTH = 1170

/** A row of stacked symbol blocks that repeats across the canvas. */
export const stackedBlocks = ({
  color,
  positions,
  heights,
  offset,
  depth
}: BlocksOptions): DividerShape => {
  const edges = [-1, 0, 1, 2].flatMap(repeat =>
    positions.map((position, index) => ({
      x: offset + position + BLOCK_PATTERN_WIDTH * repeat,
      y: heights[index]
    }))
  )
  return { color, depth, path: plane(edges, heights[heights.length - 1], BLOCK_SLOPE) }
}

export const flatPlane = (color: string, y: number): DividerShape => ({
  color,
  depth: 0,
  path: plane([], y, DIAGONAL_SLOPE)
})

export const looseBlock = (
  color: string,
  [x, y, width, height]: [number, number, number, number],
  depth: number
): DividerShape => ({
  color,
  depth,
  path: `M${x} ${y}H${x + width}V${y + height}H${Math.round(x + width * 0.18)}Z`
})

export const ellipse = (
  color: string,
  [cx, cy, rx, ry]: [number, number, number, number],
  depth: number
): DividerShape => ({
  color,
  depth,
  path: `M${cx - rx} ${cy}A${rx} ${ry} 0 1 1 ${cx + rx} ${cy}A${rx} ${ry} 0 1 1 ${cx - rx} ${cy}Z`
})

/** A diagonal that crosses the whole screen, on a canvas 100 units wide. */
export const longDiagonal = (
  color: string,
  [left, right]: [number, number],
  depth: number
): DividerShape => ({ color, depth, path: `M-5 ${left}L105 ${right}V210H-5Z` })
