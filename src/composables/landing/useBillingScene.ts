import { onBeforeUnmount, reactive, ref, watch, type Ref } from 'vue'
import { useIntersectionObserver } from '@vueuse/core'
import { createBillingSceneTimeline, type SceneClock } from '@/animations/landing/billingScene'
import { automatedMinutes, billingRows, minutesPerRow } from '@/data/landing/billingScene'
import { useMotionAllowed } from './useMotionAllowed'

const finishedClock = (): SceneClock => ({
  rows: billingRows.map(() => minutesPerRow),
  automated: automatedMinutes
})

/** Plays the hero scene while it is on screen and the visitor has not paused it. */
export function useBillingScene(scene: Ref<HTMLElement | null>) {
  const motionAllowed = useMotionAllowed()
  const clock = reactive(finishedClock())
  const isPaused = ref(false)
  const isVisible = ref(true)
  let timeline: ReturnType<typeof createBillingSceneTimeline> | null = null

  const updateClock = ({ rows, automated }: SceneClock): void => {
    Object.assign(clock.rows, rows)
    clock.automated = automated
  }

  const syncPlayback = (): void => {
    timeline?.paused(isPaused.value || !isVisible.value)
  }

  const stop = (): void => {
    timeline?.revert()
    timeline = null
  }

  watch(
    motionAllowed,
    allowed => {
      stop()
      updateClock(finishedClock())
      if (!allowed || !scene.value) return
      timeline = createBillingSceneTimeline(scene.value, updateClock)
      syncPlayback()
    },
    { flush: 'post' }
  )
  watch([isPaused, isVisible], syncPlayback)
  useIntersectionObserver(
    scene,
    entries => {
      isVisible.value = entries[entries.length - 1].isIntersecting
    },
    { threshold: 0.15 }
  )
  onBeforeUnmount(stop)

  return { clock, isPaused, motionAllowed }
}
