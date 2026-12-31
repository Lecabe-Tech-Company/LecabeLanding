import {
  ellipse,
  flatPlane,
  longDiagonal,
  looseBlock,
  slantedSteps,
  stackedBlocks,
  type DividerShape
} from '@/utils/dividerGeometry'

export interface Divider {
  /** Background of the section above and of the section below. */
  from: string
  to: string
  /** `stretch` follows the screen width; `centered` keeps its proportions. */
  fit: 'stretch' | 'centered'
  shapes: DividerShape[]
}

const colors = {
  indigo: '#4f52ff',
  indigoDark: '#3c3fbb',
  indigoLight: '#7476ff',
  lilac: '#b4b6ff',
  white: '#ffffff',
  ice: '#f4f6ff',
  navy: '#2f2a6d',
  night: '#1e1e2f'
} as const

const fromIndigo = (to: string): Divider => ({
  from: colors.indigo,
  to,
  fit: 'centered',
  shapes: [
    slantedSteps({ color: colors.indigoLight, every: 420, heights: [34, 8, 58], offset: 60, startY: 20, depth: 3 }),
    slantedSteps({ color: colors.lilac, every: 420, heights: [70, 38, 92], offset: 170, startY: 50, depth: 2 }),
    slantedSteps({ color: to, every: 420, heights: [104, 76, 112], offset: 250, startY: 96, depth: 0 })
  ]
})

/** White and ice are nearly the same tone: one step and a few loose pieces are enough. */
const lightDivider = (from: string, to: string, middle: string, offset: number): Divider => ({
  from,
  to,
  fit: 'centered',
  shapes: [
    slantedSteps({ color: middle, every: 700, heights: [34, 70], offset, startY: 60, depth: 2 }),
    slantedSteps({ color: to, every: 700, heights: [84, 52], offset: offset + 150, startY: 84, depth: 0 }),
    ...[-1, 0, 1, 2, 3, 4].flatMap(index => {
      const x = offset + 700 * index
      return [
        ellipse(middle, [x + 272, 26, 12, 12], 4),
        looseBlock(middle, [x + 330, 8, 58, 30], 5)
      ]
    })
  ]
})

const whiteToNight: Divider = {
  from: colors.white,
  to: colors.night,
  fit: 'centered',
  shapes: [
    stackedBlocks({ color: '#e3e5fd', positions: [0, 190, 300, 560, 700, 980], heights: [8, 58, 30, 66, 18, 52], offset: 60, depth: 5 }),
    stackedBlocks({ color: '#b9bcfa', positions: [0, 240, 420, 610, 850, 1010], heights: [62, 34, 74, 46, 70, 40], offset: 130, depth: 4 }),
    stackedBlocks({ color: colors.indigoDark, positions: [0, 150, 390, 640, 760, 1040], heights: [82, 64, 88, 70, 92, 76], offset: 20, depth: 3 }),
    stackedBlocks({ color: colors.navy, positions: [0, 280, 470, 690, 900, 1080], heights: [96, 84, 102, 88, 104, 92], offset: 210, depth: 2 }),
    flatPlane(colors.night, 110)
  ]
}

const nightToIce: Divider = {
  from: colors.night,
  to: colors.ice,
  fit: 'stretch',
  shapes: [
    ellipse(colors.indigoDark, [64, 190, 86, 184], 4),
    ellipse('#8b8ef8', [58, 200, 84, 168], 3),
    ellipse('#cfd3ff', [52, 210, 84, 152], 2),
    ellipse(colors.ice, [46, 222, 88, 140], 0)
  ]
}

const iceToIndigo: Divider = {
  from: colors.ice,
  to: colors.indigo,
  fit: 'stretch',
  shapes: [
    longDiagonal('#dfe1fe', [86, 0], 5),
    longDiagonal(colors.lilac, [96, 27], 4),
    longDiagonal(colors.indigoLight, [105, 56], 2),
    longDiagonal(colors.indigo, [112, 85], 0)
  ]
}

const intoFooter = (from: string, back: string, middle: string): Divider => ({
  from,
  to: colors.night,
  fit: 'centered',
  shapes: [
    slantedSteps({ color: back, every: 520, heights: [52, 20, 70], offset: 0, startY: 44, depth: 3 }),
    slantedSteps({ color: middle, every: 520, heights: [84, 58, 98], offset: 150, startY: 76, depth: 2 }),
    slantedSteps({ color: colors.night, every: 520, heights: [110, 92, 114], offset: 260, startY: 106, depth: 0 })
  ]
})

export const dividers = {
  indigoToWhite: fromIndigo(colors.white),
  indigoToIce: fromIndigo(colors.ice),
  whiteToIce: lightDivider(colors.white, colors.ice, '#e6e9ff', 40),
  iceToWhite: lightDivider(colors.ice, colors.white, '#e4e7fd', 180),
  whiteToNight,
  nightToIce,
  iceToIndigo,
  indigoToFooter: intoFooter(colors.indigo, colors.indigoDark, colors.navy),
  whiteToFooter: intoFooter(colors.white, '#c6caff', colors.indigoDark),
  iceToFooter: intoFooter(colors.ice, '#c6caff', colors.indigoDark)
}

export type DividerName = keyof typeof dividers

/** Background of a section. */
export type Tone = 'indigo' | 'white' | 'ice' | 'night'

const isDividerName = (name: string): name is DividerName => name in dividers

/** Divider between two backgrounds. Fails the build when nobody has drawn that one yet. */
export const dividerBetween = (from: Tone, to: Tone): DividerName => {
  const name = `${from}To${to[0].toUpperCase()}${to.slice(1)}`
  if (!isDividerName(name)) throw new Error(`There is no divider from ${from} to ${to}`)
  return name
}
