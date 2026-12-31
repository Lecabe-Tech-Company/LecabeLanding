import type { GlyphGesture } from '@/data/landing/glyphs'

type Timeline = gsap.core.Timeline
type PlayGesture = (timeline: Timeline, target: Element, at: number) => void

const isGhost = (target: Element): boolean => target.classList.contains('glyph__ghost')

/** Each glyph moves the way its step works: a cell drops in, a check is drawn, a bell rings. */
const gestures: Record<GlyphGesture, PlayGesture> = {
  drop: (timeline, target, at) =>
    timeline.fromTo(target, { y: -10 }, { y: 0, duration: 0.4, ease: 'steps(3)' }, at),

  slide: (timeline, target, at) =>
    timeline.fromTo(
      target,
      { x: -7, opacity: 0 },
      { x: 0, opacity: 1, duration: 0.4, ease: 'back.out(2.4)' },
      at
    ),

  draw: (timeline, target, at) =>
    timeline.fromTo(
      target,
      { drawSVG: '0%' },
      { drawSVG: '100%', duration: 0.45, ease: 'power1.inOut' },
      at
    ),

  pop: (timeline, target, at) =>
    timeline.fromTo(
      target,
      { scale: 0, transformOrigin: '20% 100%' },
      { scale: 1, duration: 0.4, ease: 'back.out(2)' },
      at
    ),

  ring: (timeline, target, at) =>
    timeline.fromTo(
      target,
      { rotation: 0, transformOrigin: '50% 0%' },
      { keyframes: { rotation: [0, 18, -15, 9, -5, 0] }, duration: 0.65, ease: 'none' },
      at
    ),

  enter: (timeline, target, at) =>
    timeline.fromTo(
      target,
      { y: -12, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.4, ease: 'power2.out' },
      at
    ),

  wave: (timeline, target, at) =>
    timeline.fromTo(
      target,
      { scaleY: 0.25, transformOrigin: '50% 50%' },
      { keyframes: { scaleY: [0.25, 1, 0.5, 1.1, 1] }, duration: 0.6, ease: 'none' },
      at
    ),

  scan: (timeline, target, at) =>
    timeline
      .fromTo(
        target,
        { y: -12, opacity: 1 },
        {
          keyframes: { y: [-12, 12, isGhost(target) ? -12 : 0] },
          duration: 0.7,
          ease: 'power1.inOut'
        },
        at
      )
      .set(target, { opacity: isGhost(target) ? 0 : 1 })
}

/** Plays the gesture of the glyph inside `container`, if that glyph has a moving part. */
export const playGlyphGesture = (timeline: Timeline, container: Element, at: number): void => {
  const target = container.querySelector<SVGElement>('[data-gesture]')
  if (!target) return
  gestures[target.dataset.gesture as GlyphGesture](timeline, target, at)
}
