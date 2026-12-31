import { onBeforeUnmount, onMounted, ref, watch, type Ref } from 'vue'
import { gsap, ScrollTrigger } from '@/animations/landing/gsap'
import { HOURS_PER_MONTH } from '@/utils/hoursCalculator'
import { useMotionAllowed } from './useMotionAllowed'

interface AnimatedHoursOptions {
  /** The panel that starts counting the first time it comes into view. */
  result: Ref<{ root: HTMLElement | null } | null>
  /** Once the visitor types their own numbers, the total never restarts from zero. */
  hasOwnNumbers: Ref<boolean>
}

/** Moves the displayed total to the new value instead of jumping to it. */
export function useAnimatedHours(
  hours: Ref<number>,
  { result, hasOwnNumbers }: AnimatedHoursOptions
) {
  const motionAllowed = useMotionAllowed()
  const shownHours = ref(hours.value)
  const filledHours = ref(Math.round(hours.value))
  const triggers: ScrollTrigger[] = []
  let tween: gsap.core.Tween | null = null
  let monthTween: gsap.core.Tween | null = null

  const stop = (): void => {
    tween?.kill()
    monthTween?.kill()
  }

  const show = (value: number): void => {
    shownHours.value = value
    filledHours.value = Math.round(value)
  }

  watch(hours, next => {
    stop()
    if (!motionAllowed.value || Math.abs(next - shownHours.value) < 1) {
      show(next)
      return
    }
    const counter = { value: shownHours.value }
    tween = gsap.to(counter, {
      value: next,
      duration: 0.5,
      ease: 'power2.out',
      onUpdate: () => show(counter.value),
      onComplete: () => show(next)
    })
  })

  const countUp = (): void => {
    if (hasOwnNumbers.value) return
    tween?.kill()
    filledHours.value = 0
    const counter = { value: 0 }
    tween = gsap.to(counter, {
      value: hours.value,
      duration: 0.9,
      ease: 'power1.out',
      onUpdate: () => {
        shownHours.value = counter.value
      }
    })
  }

  const fillMonth = (): void => {
    if (hasOwnNumbers.value) return
    const target = Math.min(HOURS_PER_MONTH, Math.round(hours.value))
    const counter = { value: 0 }
    monthTween = gsap.to(counter, {
      value: target,
      duration: Math.min(1.4, 0.3 + target * 0.045),
      ease: 'none',
      onUpdate: () => {
        if (!hasOwnNumbers.value) filledHours.value = Math.round(counter.value)
      }
    })
  }

  const playOnArrival = (trigger: Element, start: string, onEnter: () => void): void => {
    triggers.push(ScrollTrigger.create({ trigger, start, once: true, onEnter }))
  }

  onMounted(() => {
    const panel = result.value?.root
    const monthGrid = panel?.querySelector('.month-grid')
    if (!panel || !monthGrid) return
    const isBelowScreen = panel.getBoundingClientRect().top > window.innerHeight * 0.94
    if (!isBelowScreen) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    playOnArrival(panel, 'top 94%', countUp)
    playOnArrival(monthGrid, 'top 84%', fillMonth)
  })
  onBeforeUnmount(() => {
    stop()
    triggers.forEach(trigger => trigger.kill())
  })

  return { shownHours, filledHours }
}
