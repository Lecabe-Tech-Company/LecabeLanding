import { manualActions, minutesPerRow } from '@/data/landing/billingScene'
import { playGlyphGesture } from './glyphGestures'
import { gsap } from './gsap'

type Timeline = gsap.core.Timeline

/** Minutes the team has spent so far, row by row and with the automation. */
export interface SceneClock {
  rows: number[]
  automated: number
}

/** Horizontal centre of each station, shared with the drawing. */
export const STATION_X = [90, 230, 370, 510]
/** Column where the result of each row lands: the exception goes to the last one. */
export const RESULT_COLUMN = [0, 1, 3, 2]

const ROW_HEIGHT = 44
const BRANCH_X = STATION_X[2]
const EXCEPTION_ROW = 2

const rowCentre = (index: number): number => 60 + ROW_HEIGHT * index

interface SceneParts {
  cursor: Element
  rows: Element[]
  wires: Element[]
  stations: Element[]
  stationShapes: Element[]
  stationLabels: Element[]
  tokens: Element[]
  resultCards: Element[]
  automatedBar: Element
}

const readParts = (scene: Element): SceneParts => {
  const all = (selector: string): Element[] => [...scene.querySelectorAll(selector)]
  const stations = all('.station')
  return {
    cursor: scene.querySelector('.cursor')!,
    rows: all('.row'),
    wires: all('.wire'),
    stations,
    stationShapes: stations.map(station => station.querySelector('.station__scale')!),
    stationLabels: all('.station-label'),
    tokens: all('.token'),
    resultCards: all('.result__content'),
    automatedBar: scene.querySelector('.comparison__automated i')!
  }
}

const resetScene = (timeline: Timeline, scene: Element, parts: SceneParts, clock: SceneClock): void => {
  timeline
    .set(parts.resultCards, { opacity: 0 }, 0)
    .set(parts.wires, { drawSVG: '0%' }, 0)
    .set(parts.stationShapes, { opacity: 0.38 }, 0)
    .set(parts.stationLabels, { opacity: 0.9 }, 0)
    .set(
      scene.querySelectorAll('.row__status, .row .row__time, .row__waiting, .row__action'),
      { opacity: 0 },
      0
    )
    .set(parts.tokens, { opacity: 0 }, 0)
    .set(parts.rows, { opacity: 1 }, 0)
    .set(parts.cursor, { x: 560, y: 236, opacity: 1 }, 0)
    .set(clock, { automated: 0 }, 0)
    .set(clock.rows, { 0: 0, 1: 0, 2: 0, 3: 0 }, 0)
    .set(parts.automatedBar, { opacity: 0.55 }, 0)
}

/** By hand: the first row shows every action, the others repeat the script faster. */
const playManualWork = (timeline: Timeline, parts: SceneParts, clock: SceneClock): number => {
  let cursor = 0.35

  parts.rows.forEach((row, index) => {
    const isFirst = index === 0
    const time = row.querySelector('.row__time')
    const waiting = row.querySelector('.row__waiting')
    const background = row.querySelector('.row__background')
    const actionSeconds = isFirst ? 0.82 : 0.2 - 0.03 * index
    const waitingSeconds = actionSeconds * (isFirst ? 1.15 : 1)
    let spent = 0

    timeline
      .to(
        parts.cursor,
        { x: 452, y: rowCentre(index), duration: isFirst ? 0.45 : 0.2, ease: 'power1.inOut' },
        cursor - (isFirst ? 0.1 : 0.12)
      )
      .to(background, { fill: '#e9ebff', duration: 0.12 }, cursor)
      .set(time, { opacity: 1 }, cursor)

    row.querySelectorAll('.row__action').forEach((action, step) => {
      const { minutes } = manualActions[step]
      const isWaiting = minutes === 0
      const seconds = isWaiting ? waitingSeconds : actionSeconds
      spent += minutes
      timeline.set(action, { opacity: 1 }, cursor)

      if (isWaiting) {
        timeline
          .set(time, { opacity: 0 }, cursor)
          .set(waiting, { opacity: 1 }, cursor)
          .set(time, { opacity: 1 }, cursor + seconds)
          .set(waiting, { opacity: 0 }, cursor + seconds)
      } else {
        timeline.to(
          clock.rows,
          { [index]: spent, duration: actionSeconds * 0.8, ease: 'none' },
          cursor
        )
        if (isFirst) {
          timeline.to(
            parts.cursor,
            { scale: 0.86, duration: 0.08, repeat: 1, yoyo: true },
            cursor + 0.08
          )
        }
      }

      cursor += seconds
      timeline.set(action, { opacity: 0 }, cursor)
    })

    timeline
      .set(row.querySelector('.row__status'), { opacity: 1 }, cursor)
      .to(background, { fill: '#ffffff', duration: 0.15 }, cursor + 0.1)
    cursor += isFirst ? 0.35 : 0.1
  })

  return cursor
}

const connectStations = (timeline: Timeline, parts: SceneParts, at: number): void => {
  timeline
    .addLabel('automated', at)
    .to(parts.cursor, { x: 610, y: 250, opacity: 0, duration: 0.5, ease: 'power2.in' }, 'automated')
    .to(parts.automatedBar, { opacity: 1, duration: 0.3 }, 'automated')

  parts.wires.forEach((wire, index) =>
    timeline.to(
      wire,
      { drawSVG: '100%', duration: 0.3, ease: 'none' },
      `automated+=${0.1 + index * 0.08}`
    )
  )
  parts.stationShapes.forEach((shape, index) =>
    timeline.to(
      [shape, parts.stationLabels[index]],
      { opacity: 1, duration: 0.3 },
      `automated+=${0.2 + index * 0.13}`
    )
  )
}

const passThroughStation = (
  timeline: Timeline,
  { stations, stationShapes }: SceneParts,
  index: number,
  at: number
): void => {
  timeline.fromTo(
    stationShapes[index],
    { scale: 1, transformOrigin: '50% 50%' },
    {
      keyframes: { scale: [1, 0.93, 1.04, 1] },
      duration: 0.34,
      ease: 'none',
      immediateRender: false
    },
    at
  )
  const gesture = gsap.timeline()
  playGlyphGesture(gesture, stations[index], 0)
  timeline.add(gesture, at)
}

/** Automated: every row runs through the stations, and only the exception stops at a person. */
const playAutomation = (
  timeline: Timeline,
  parts: SceneParts,
  clock: SceneClock,
  start: number
): void => {
  parts.tokens.forEach((token, index) => {
    let cursor = start + index * 0.62
    const move = (vars: gsap.TweenVars, duration: number, ease = 'power1.inOut'): void => {
      timeline.to(token, { ...vars, duration, ease }, cursor)
      cursor += duration
    }
    const pass = (station: number): void => {
      passThroughStation(timeline, parts, station, cursor - 0.05)
    }

    timeline
      .set(token, { x: 34, y: rowCentre(index) + 6, opacity: 1 }, cursor)
      .to(parts.rows[index], { opacity: 0.8, duration: 0.3 }, cursor)

    move({ y: 318 }, 0.4, 'power1.in')
    move({ x: STATION_X[0] }, 0.12, 'none')
    pass(0)
    cursor += 0.05
    move({ x: STATION_X[1] }, 0.3)
    pass(1)
    cursor += 0.05
    move({ x: STATION_X[2] }, 0.3)
    pass(2)
    cursor += 0.05

    if (index === EXCEPTION_ROW) {
      move({ x: 440 }, 0.22)
      timeline
        .fromTo(
          parts.stations[3].querySelector('.station__pulse'),
          { scale: 1, opacity: 1, transformOrigin: '50% 50%' },
          {
            scale: 1.3,
            opacity: 0,
            duration: 0.7,
            repeat: 1,
            ease: 'power1.out',
            immediateRender: false
          },
          cursor
        )
        .to(clock, { automated: minutesPerRow, duration: 1.4, ease: 'none' }, cursor)
      cursor += 1.4
      move({ x: STATION_X[3] }, 0.2, 'power1.in')
      pass(3)
      cursor += 0.12
      move({ y: 460 }, 0.34, 'power1.in')
    } else {
      const targetX = STATION_X[RESULT_COLUMN[index]]
      const goesStraightDown = targetX === BRANCH_X
      move({ y: goesStraightDown ? 460 : 400 }, 0.26, goesStraightDown ? 'power1.in' : 'none')
      if (!goesStraightDown) {
        move({ x: targetX }, (BRANCH_X - targetX) / 560, 'none')
        move({ y: 460 }, 0.16, 'none')
      }
    }

    timeline
      .set(token, { opacity: 0 }, cursor)
      .fromTo(
        parts.resultCards[index],
        { opacity: 0, y: -10 },
        { opacity: 1, y: 0, duration: 0.35, ease: 'back.out(2)', immediateRender: false },
        cursor - 0.04
      )
  })

  timeline.to(parts.rows, { opacity: 1, duration: 0.4 }, '>-.1')
}

/**
 * Hero scene. The same four invoices are collected twice: by hand, five actions
 * per row, and automated, where only the exception takes up the team's time.
 */
export function createBillingSceneTimeline(
  scene: Element,
  onTick: (clock: SceneClock) => void
): Timeline {
  const clock: SceneClock = { rows: [0, 0, 0, 0], automated: 0 }
  const parts = readParts(scene)
  const timeline = gsap.timeline({
    repeat: -1,
    repeatDelay: 4.5,
    defaults: { ease: 'power2.out' },
    onUpdate: () => onTick(clock)
  })

  resetScene(timeline, scene, parts, clock)
  const manualEnd = playManualWork(timeline, parts, clock)
  const automatedStart = manualEnd + 0.35
  connectStations(timeline, parts, automatedStart)
  playAutomation(timeline, parts, clock, automatedStart + 0.85)

  return timeline
}
