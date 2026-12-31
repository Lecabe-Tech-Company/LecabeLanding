/**
 * Line icons drawn on a 48 x 48 grid with a single stroke.
 * `still` is the part that never moves; `motion` is the part that acts out
 * what the step does, and `gesture` names how it moves.
 */
export type GlyphGesture = 'drop' | 'slide' | 'draw' | 'pop' | 'ring' | 'enter' | 'wave' | 'scan'

export interface GlyphMotion {
  gesture: GlyphGesture
  path: string
  variant?: 'filled' | 'thick' | 'ghost'
}

export interface Glyph {
  still: string
  motion?: GlyphMotion
}

const defineGlyphs = <Name extends string>(glyphs: Record<Name, Glyph>): Record<Name, Glyph> => glyphs

export const glyphs = defineGlyphs({
  spreadsheet: {
    still: 'M6 8H42V40H6ZM6 18H42M18 8V40',
    motion: { gesture: 'drop', path: 'M21 22H39V29H21Z', variant: 'filled' }
  },
  invoice: {
    still: 'M4 10H31V38H4ZM10 17V31M15 17V31M19 17V31M25 17V31',
    motion: { gesture: 'slide', path: 'M35 24H46M40.5 18L46.5 24L40.5 30' }
  },
  receipt: {
    still: 'M10 5H38V43L33.3 39L28.7 43L24 39L19.3 43L14.7 39L10 43Z',
    motion: { gesture: 'draw', path: 'M17 22L22.5 27.5L32 17' }
  },
  conversation: {
    still: 'M23 18A7 7 0 1 1 9 18A7 7 0 1 1 23 18ZM4 42C4 32 9 29 16 29S28 32 28 42',
    motion: { gesture: 'pop', path: 'M27 5H45V18H37L32 23V18H27Z' }
  },
  notify: {
    still: 'M24 40H5V8H37V17M5 17H37M15 8V40',
    motion: { gesture: 'ring', path: 'M27 36H47C44.5 33.5 44.5 31 44.5 29C44.5 25 41.5 22.5 37 22.5S29.5 25 29.5 29C29.5 31 29.5 33.5 27 36ZM34.5 41H39.5' }
  },
  inbox: {
    still: 'M5 20V43H43V20M5 21L24 34L43 21',
    motion: { gesture: 'enter', path: 'M13 25V5H35V25M19 12H29M19 18.5H29' }
  },
  compare: {
    still: 'M4 8H20V40H4ZM8.5 16H15.5M8.5 24H15.5M8.5 32H15.5M28 8H44V40H28Z',
    motion: { gesture: 'draw', path: 'M32.5 16H39.5M32.5 24H39.5M32.5 32H39.5' }
  },
  sort: {
    still: 'M24 3V15L11 27M24 15L37 27M3 29H19V44H3ZM29 29H45V44H29ZM37 33V37.5M37 39.2V41',
    motion: { gesture: 'draw', path: 'M7 36.5L10 39.5L15 33.5' }
  },
  decide: {
    still: 'M23 18A7 7 0 1 1 9 18A7 7 0 1 1 23 18ZM4 42C4 32 9 29 16 29S28 32 28 42M33 24L42 33M42 24L33 33',
    motion: { gesture: 'draw', path: 'M31 11L35.5 15.5L44 6.5' }
  },
  system: {
    still: 'M5 7H43V35H5ZM24 35V43M15 43H33',
    motion: { gesture: 'enter', path: 'M24 12V27M17.5 21L24 27.5L30.5 21' }
  },
  voiceMessage: {
    still: 'M4 5H44V34H22L13 43V34H4Z',
    motion: { gesture: 'wave', path: 'M13 16.5V22.5M18.5 12.5V26.5M24 15.5V23.5M29.5 11V28M35 16.5V22.5' }
  },
  scanText: {
    still: 'M5 14V5H14M34 5H43V14M43 34V43H34M14 43H5V34M13 15H35M13 33H27',
    motion: { gesture: 'scan', path: 'M13 24H35', variant: 'thick' }
  },
  checklist: {
    still: 'M9 8H18M30 8H39V44H9V8M18 4H30V12H18ZM27 22H33M27 33H33',
    motion: { gesture: 'draw', path: 'M14.5 21.5L17.5 24.5L22.5 18.5M14.5 32.5L17.5 35.5L22.5 29.5' }
  },
  confirm: {
    still: 'M23 18A7 7 0 1 1 9 18A7 7 0 1 1 23 18ZM4 42C4 32 9 29 16 29S28 32 28 42',
    motion: { gesture: 'draw', path: 'M29 15L35 21L45 9' }
  },
  reply: {
    still: 'M44 27V36H4V8H22M24 36V43M15 43H33',
    motion: { gesture: 'pop', path: 'M28 4H46V17H38L33 22V17H28Z' }
  },
  requestDocument: {
    still: 'M3 10H31V38H3ZM15.1 20A3.6 3.6 0 1 1 7.9 20A3.6 3.6 0 1 1 15.1 20ZM6.5 31C6.5 28 8 27 11.5 27S16.5 28 16.5 31M20.5 20H27M20.5 28H27',
    motion: { gesture: 'slide', path: 'M35 24H46M40.5 18L46.5 24L40.5 30' }
  },
  badge: {
    still: 'M5 14V5H14M34 5H43V14M43 34V43H34M14 43H5V34M12 14H36V34H12ZM21.6 21.5A2.6 2.6 0 1 1 16.4 21.5A2.6 2.6 0 1 1 21.6 21.5ZM15.5 29C15.5 27 16.5 26.5 19 26.5S22.5 27 22.5 29M27 21H32M27 27H32',
    motion: { gesture: 'scan', path: 'M8 24H40', variant: 'ghost' }
  },
  sign: {
    still: 'M23 18A7 7 0 1 1 9 18A7 7 0 1 1 23 18ZM4 42C4 32 9 29 16 29S28 32 28 42',
    motion: { gesture: 'pop', path: 'M29 27L31 20L42 5L47 9L36 24ZM30 33H46' }
  },
  send: {
    still: 'M14 11H45V37H14ZM14 12L29.5 26L45 12',
    motion: { gesture: 'slide', path: 'M1 17H9M4 24H10M1 31H9' }
  },
  register: {
    still: 'M5 7H43V35H5ZM24 35V43M15 43H33',
    motion: { gesture: 'enter', path: 'M28 16A4 4 0 1 1 20 16A4 4 0 1 1 28 16ZM16 29.5C16 24.5 19 23 24 23S32 24.5 32 29.5' }
  },
  document: {
    still: 'M11 4H31L38 11V44H11ZM17 17H32M17 25H32M17 33H26'
  },
  barcode: {
    still: 'M5 10H43V38H5ZM12 17V31M18 17V31M23 17V31M30 17V31M36 17V31'
  },
  chat: {
    still: 'M4 6H44V34H22L13 43V34H4ZM13 16H35M13 24H27'
  },
  idCard: {
    still: 'M5 9H43V39H5ZM20.5 20A4 4 0 1 1 12.5 20A4 4 0 1 1 20.5 20ZM10 32C10 28.5 12 27.5 16.5 27.5S23 28.5 23 32M29 20H37M29 28H37'
  },
  other: {
    still: 'M6 6H20V20H6ZM28 6H42V20H28ZM6 28H20V42H6ZM35 28V42M28 35H42'
  }
})

export type GlyphName = keyof typeof glyphs
