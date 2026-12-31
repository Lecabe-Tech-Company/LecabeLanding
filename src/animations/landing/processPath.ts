import { playGlyphGesture } from './glyphGestures'
import { gsap } from './gsap'

interface ProcessPathOptions {
  /** On phones only one step shows at a time, so the text changes instead of piling up. */
  isCompact: boolean
  onStep: (index: number) => void
  onComplete: () => void
}

interface PathStep {
  icon: Element
  shape: Element
  pulse: Element | null
  rail: Element
  text: Element
  sentence: Element
  deciding: Element | null
  isPerson: boolean
  position: { x: number; y: number; radius: number }
}

interface StepColors {
  background: string
  stroke: string
}

const WAITING_COLORS = { background: '#ffffff', border: '#7a80b5', stroke: '#5c62a8' }
const PULSE_SECONDS = 0.6
const TRAVEL_SECONDS = 0.36

const colorsFor = (icon: Element): StepColors => {
  if (icon.classList.contains('step-icon--ai')) return { background: '#2fe0b0', stroke: '#2f2a6d' }
  if (icon.classList.contains('step-icon--person')) {
    return { background: '#2f2a6d', stroke: '#ffffff' }
  }
  return { background: '#4f52ff', stroke: '#ffffff' }
}

const readingSeconds = (text: Element): number =>
  0.1 + (text.textContent ?? '').trim().split(/\s+/).length * 0.2

const readSteps = (path: Element): PathStep[] => {
  const origin = path.getBoundingClientRect()
  return [...path.querySelectorAll('.path__steps > li')].map(item => {
    const icon = item.querySelector('.step-icon')!
    const box = icon.getBoundingClientRect()
    return {
      icon,
      shape: icon.querySelector('.step-icon__shape')!,
      pulse: icon.querySelector('.step-icon__pulse'),
      rail: item.querySelector('.path__rail b')!,
      text: item.querySelector('.path__text')!,
      sentence: item.querySelector('.path__text p')!,
      deciding: item.querySelector('.path__text em'),
      isPerson: icon.classList.contains('step-icon--person'),
      position: {
        x: box.left - origin.left + box.width / 2,
        y: box.top - origin.top + box.height / 2,
        radius: box.width / 2
      }
    }
  })
}

export const stepLabel = (index: number): string => `step-${index}`

/**
 * An item travels along the steps of a process. The text of each step comes in
 * when the item arrives and stays for as long as it takes to read it.
 */
export function createProcessPathTimeline(
  panel: Element,
  { isCompact, onStep, onComplete }: ProcessPathOptions
): gsap.core.Timeline {
  const path = panel.querySelector('.path')!
  const token = panel.querySelector('.path__token')!
  const verdict = panel.querySelector('.process-panel__verdict')!
  const steps = readSteps(path)
  const timeline = gsap.timeline({ paused: true, defaults: { ease: 'power2.out' }, onComplete })

  const showText = (index: number, at: number): void => {
    if (isCompact) {
      timeline.call(onStep, [index], at)
      return
    }
    if (index > 0) timeline.to(steps[index - 1].sentence, { opacity: 0.68, duration: 0.3 }, at)
    timeline.fromTo(
      steps[index].text,
      { y: 12, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.4, immediateRender: false },
      at
    )
  }

  const activate = ({ icon, shape }: PathStep, at: number): void => {
    const { background, stroke } = colorsFor(icon)
    timeline
      .to(shape, { fill: background, stroke: background, duration: 0.18 }, at)
      .to(icon, { color: stroke, stroke, duration: 0.18 }, at)
    playGlyphGesture(timeline, icon, at + 0.05)
  }

  /** The path stops at a person: the icon pulses while the decision is being made. */
  const waitForPerson = (step: PathStep, index: number, at: number): number => {
    const pulses = Math.max(2, Math.round(readingSeconds(step.text) / PULSE_SECONDS))
    const start = at - 0.1
    const end = start + pulses * PULSE_SECONDS

    showText(index, start)
    timeline
      .to(step.deciding, { opacity: 1, duration: 0.2 }, start)
      .fromTo(
        step.pulse,
        { scale: 1, opacity: 0.9, transformOrigin: '50% 50%' },
        {
          scale: 1.28,
          opacity: 0,
          duration: PULSE_SECONDS,
          repeat: pulses - 1,
          ease: 'power1.out'
        },
        start
      )
      .to(step.deciding, { opacity: 0, duration: 0.2 }, end)
      .to(token, { x: step.position.x, duration: 0.2, ease: 'power1.in' }, end)
    activate(step, end)
    timeline.addLabel(stepLabel(index), end)
    return end + 0.42
  }

  const runAutomatically = (step: PathStep, index: number, at: number): number => {
    activate(step, at)
    showText(index, at + 0.12)
    timeline.addLabel(stepLabel(index), at + 0.52)
    return at + 0.2 + readingSeconds(step.text)
  }

  const travelTo = (next: PathStep, rail: Element, at: number): number => {
    const stopBefore = next.isPerson ? next.position.radius + (isCompact ? 10 : 26) : 0
    timeline
      .to(
        token,
        {
          x: next.position.x - stopBefore,
          y: next.position.y,
          duration: TRAVEL_SECONDS,
          ease: 'power1.inOut'
        },
        at
      )
      .to(rail, { scaleX: 1, duration: TRAVEL_SECONDS, ease: 'power1.inOut' }, at)
    return at + TRAVEL_SECONDS - 0.06
  }

  steps.forEach(({ shape, icon, rail }) => {
    timeline
      .set(shape, { fill: WAITING_COLORS.background, stroke: WAITING_COLORS.border }, 0)
      .set(icon, { color: WAITING_COLORS.stroke, stroke: WAITING_COLORS.stroke }, 0)
      .set(rail, { scaleX: 0 }, 0)
  })
  timeline.set(isCompact ? verdict : [...steps.map(({ text }) => text), verdict], { opacity: 0 }, 0)

  const { position: start } = steps[0]
  timeline
    .set(token, { x: start.x, y: start.y - start.radius - 30, opacity: 0 }, 0)
    .to(token, { y: start.y - start.radius - 20, opacity: 1, duration: 0.25 }, 0.1)
    .to(token, { y: start.y, duration: 0.2, ease: 'power2.in' }, 0.35)

  let cursor = 0.52
  steps.forEach((step, index) => {
    cursor = step.isPerson
      ? waitForPerson(step, index, cursor)
      : runAutomatically(step, index, cursor)
    const next = steps[index + 1]
    if (next) cursor = travelTo(next, step.rail, cursor)
    else timeline.set(token, { opacity: 0 }, cursor)
  })

  if (!isCompact) {
    timeline.to(
      steps.map(({ sentence }) => sentence),
      { opacity: 1, duration: 0.4 },
      cursor - 0.4
    )
  }
  timeline.fromTo(
    verdict,
    { opacity: 0, y: 10 },
    { opacity: 1, y: 0, duration: 0.5, immediateRender: false },
    cursor - 0.2
  )

  return timeline
}
