import { gsap, ScrollTrigger } from './gsap'

/**
 * Scroll movement of the landing. Each effect says something about its section:
 * lines are drawn, results arrive after the work, the map receives its marks.
 * Content is always complete without them, so nothing depends on scrolling.
 */
interface EffectContext {
  root: ParentNode
  /** Elements still below the screen; what has already been seen never disappears. */
  upcoming: (selector: string) => HTMLElement[]
  isWide: boolean
}

/** Faint enough to notice the change, with the contrast that small text needs. */
const READABLE_DIM = 0.7

type SectionEffect = (context: EffectContext) => void

const onceVisible = (trigger: Element, start = 'top 85%'): ScrollTrigger.Vars => ({
  trigger,
  start,
  once: true
})

const fillProgressBar: SectionEffect = ({ root }) => {
  gsap.fromTo(
    root.querySelector('.scroll-progress'),
    { scaleX: 0 },
    { scaleX: 1, ease: 'none', scrollTrigger: { start: 0, end: 'max', scrub: 0.3 } }
  )
}

const liftExamplesCard: SectionEffect = ({ root }) => {
  const card = root.querySelector<HTMLElement>('.examples__card')
  if (!card?.parentElement || window.scrollY >= 40) return
  const section = card.parentElement
  const sectionTop = (): number => section.getBoundingClientRect().top + window.scrollY
  gsap.fromTo(
    card,
    { y: 44 },
    {
      y: 0,
      ease: 'none',
      scrollTrigger: {
        trigger: section,
        start: () => `top ${Math.min(window.innerHeight, sectionTop())}px`,
        end: 'top 45%',
        scrub: 0.4
      }
    }
  )
}

/** Titles arrive slanted like the symbol and straighten up. */
const straightenTitles: SectionEffect = ({ upcoming, isWide }) => {
  upcoming('section h2:not(.visually-hidden)').forEach(title =>
    gsap.fromTo(
      title,
      { ...(isWide ? { x: 26, skewX: -14 } : { x: -14, skewX: -7 }), transformOrigin: '0% 100%' },
      {
        x: 0,
        skewX: 0,
        duration: 0.7,
        ease: 'power3.out',
        clearProps: 'transform',
        scrollTrigger: onceVisible(title, 'top 90%')
      }
    )
  )
}

const settleDividers: SectionEffect = ({ upcoming }) => {
  upcoming('.divider').forEach(divider =>
    gsap.fromTo(
      divider.querySelectorAll('[data-depth]:not([data-depth="0"])'),
      { y: (_index: number, layer: SVGElement) => Number(layer.dataset.depth) * 13 },
      {
        y: 0,
        ease: 'none',
        stagger: { amount: 0.25, from: 'center' },
        scrollTrigger: { trigger: divider, start: 'top 100%', end: 'top 52%', scrub: 0.5 }
      }
    )
  )
}

const revealWork: SectionEffect = ({ upcoming }) => {
  upcoming('.cases li, .projects li').forEach(item => {
    const result = item.querySelector('.cases__result, .projects__result')
    const timeline = gsap.timeline({ scrollTrigger: onceVisible(item) })
    timeline
      .fromTo(
        item,
        { '--line-scale': 0 },
        { '--line-scale': 1, duration: 0.8, ease: 'power2.inOut' }
      )
      .fromTo(
        item.querySelector('h3'),
        { x: -18, opacity: READABLE_DIM },
        { x: 0, opacity: 1, duration: 0.5, ease: 'power2.out' },
        0.1
      )
    if (!result) return
    timeline.fromTo(
      result,
      { scale: 0.86, transformOrigin: '0% 60%' },
      { scale: 1, duration: 0.55, ease: 'back.out(1.7)', clearProps: 'transform' },
      0.2
    )
  })
}

const connectWorkStages: SectionEffect = ({ upcoming }) => {
  upcoming('.stages li').forEach((stage, index, stages) => {
    gsap.fromTo(
      stage,
      { '--step-color': '#a4a9ec' },
      {
        '--step-color': '#4f52ff',
        duration: 0.3,
        scrollTrigger: {
          trigger: stage,
          start: 'top 72%',
          toggleActions: 'play none none reverse'
        }
      }
    )
    if (index === stages.length - 1) return
    gsap.fromTo(
      stage,
      { '--line-scale': 0 },
      {
        '--line-scale': 1,
        ease: 'none',
        scrollTrigger: { trigger: stage, start: 'top 70%', end: 'bottom 70%', scrub: 0.3 }
      }
    )
  })
}

const markProcessMap: SectionEffect = ({ upcoming, isWide }) => {
  upcoming('.process-map__sheet').forEach(sheet =>
    gsap.fromTo(
      sheet,
      { '--fold': 0 },
      {
        '--fold': 1,
        duration: 0.5,
        ease: 'back.out(1.8)',
        scrollTrigger: onceVisible(sheet, 'top 82%')
      }
    )
  )
  upcoming('.process-map__sheet li').forEach(entry => {
    gsap
      .timeline({ scrollTrigger: onceVisible(entry, 'top 84%') })
      .fromTo(
        entry.querySelectorAll('.glyph path'),
        { drawSVG: '0%' },
        { drawSVG: '100%', duration: 0.6, ease: 'power1.inOut' }
      )
      .fromTo(
        entry.querySelector('em'),
        { scale: 1.25, transformOrigin: isWide ? '100% 50%' : '0% 50%' },
        { scale: 1, duration: 0.26, ease: 'power3.in' },
        0.35
      )
  })
}

const lightUpCommitments: SectionEffect = ({ upcoming }) => {
  upcoming('.commitments li').forEach((item, index) => {
    gsap.fromTo(
      item,
      { '--line-scale': 0, '--line-origin': index ? '100%' : '0%' },
      { '--line-scale': 1, duration: 0.9, ease: 'power3.inOut', scrollTrigger: onceVisible(item) }
    )
    gsap.fromTo(
      item.children,
      { opacity: READABLE_DIM },
      {
        opacity: 1,
        ease: 'none',
        scrollTrigger: { trigger: item, start: 'top 92%', end: 'top 66%', scrub: 0.2 }
      }
    )
  })
}

const dropQuestions: SectionEffect = ({ upcoming }) => {
  const questions = upcoming('.faq details')
  if (questions.length === 0) return
  ScrollTrigger.batch(questions, {
    start: 'top 88%',
    once: true,
    onEnter: batch =>
      gsap
        .timeline()
        .fromTo(
          batch,
          { '--line-scale': 0 },
          { '--line-scale': 1, duration: 0.5, ease: 'power2.out', stagger: 0.06 }
        )
        .fromTo(
          batch,
          { '--arrow-shift': '-14px' },
          { '--arrow-shift': '0px', duration: 0.55, ease: 'bounce.out', stagger: 0.06 },
          0.1
        )
  })
}

/** The pieces of the symbol rise more slowly than the page. */
const driftClosingPattern: SectionEffect = ({ root }) => {
  const closing = root.querySelector('.closing')
  if (!closing) return
  gsap.fromTo(
    closing,
    { '--pattern-shift': -70 },
    {
      '--pattern-shift': 70,
      ease: 'none',
      scrollTrigger: { trigger: closing, start: 'top bottom', end: 'bottom top', scrub: 0.4 }
    }
  )
}

const effects: SectionEffect[] = [
  fillProgressBar,
  liftExamplesCard,
  straightenTitles,
  settleDividers,
  revealWork,
  connectWorkStages,
  markProcessMap,
  lightUpCommitments,
  dropQuestions,
  driftClosingPattern
]

/** Starts every effect present on the page. Returns the function that removes them. */
export function startSectionEffects(root: ParentNode): () => void {
  const media = gsap.matchMedia()
  media.add('(prefers-reduced-motion: no-preference)', () => {
    const context: EffectContext = {
      root,
      isWide: window.innerWidth > 860,
      upcoming: selector =>
        [...root.querySelectorAll<HTMLElement>(selector)].filter(
          element =>
            element.offsetParent && element.getBoundingClientRect().top > window.innerHeight * 0.94
        )
    }
    effects.forEach(effect => effect(context))
  })
  return () => media.revert()
}
