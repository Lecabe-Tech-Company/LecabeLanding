import { onBeforeUnmount, onMounted, ref, watch, type Ref } from 'vue'
import { useEventListener } from '@vueuse/core'
import { createProcessPathTimeline, stepLabel } from '@/animations/landing/processPath'
import { useIsPhone } from './useIsPhone'
import { useMotionAllowed } from './useMotionAllowed'

interface PlaybackOptions {
  isActive: () => boolean
  onStep: (index: number) => void
}

type PathTimeline = ReturnType<typeof createProcessPathTimeline>

/**
 * Plays the path of a process while it is in view. Leaving before the end
 * rewinds it, so nobody comes back to the middle of the story.
 */
export function useProcessPlayback(
  panel: Ref<HTMLElement | null>,
  { isActive, onStep }: PlaybackOptions
) {
  const motionAllowed = useMotionAllowed()
  const isPhone = useIsPhone()
  const isPlaying = ref(false)
  let timeline: PathTimeline | null = null
  let pendingCheck = 0

  /** Shows the finished path. */
  const stop = (): void => {
    if (!timeline) return
    timeline.pause().revert()
    timeline = null
    isPlaying.value = false
  }

  /** Goes back to the first step and waits for the path to be in view. */
  const rewind = (): void => {
    stop()
    onStep(0)
    if (!panel.value || !motionAllowed.value) return
    timeline = createProcessPathTimeline(panel.value, {
      isCompact: isPhone.value,
      onStep,
      onComplete: stop
    })
    isPlaying.value = true
    timeline.time(0.001)
    playWhenVisible()
  }

  const playWhenVisible = (): void => {
    pendingCheck = 0
    const path = panel.value?.querySelector('.path')
    if (!timeline || !path || !isActive()) return

    const { top, bottom } = path.getBoundingClientRect()
    const isOutOfView = bottom < 0 || top > window.innerHeight
    if (!timeline.paused()) {
      if (isOutOfView) rewind()
      return
    }
    const isReadable =
      top >= -8 && (bottom < window.innerHeight * 0.98 || top < window.innerHeight * 0.5)
    if (!isOutOfView && isReadable) timeline.play()
  }

  const scheduleCheck = (): void => {
    pendingCheck ||= requestAnimationFrame(playWhenVisible)
  }

  const replay = (): void => {
    rewind()
    timeline?.play()
  }

  const toggle = (): void => {
    if (isPlaying.value) stop()
    else replay()
  }

  /** Jumps ahead to a step whose text has not arrived yet. */
  const skipTo = (index: number): void => {
    const target = timeline?.labels[stepLabel(index)]
    if (timeline && target !== undefined && timeline.time() < target) timeline.time(target)
  }

  /** Positions change with the width of the page: measure again and carry on from the same moment. */
  const remeasure = (): void => {
    if (!timeline) return
    const time = timeline.time()
    const wasPlaying = !timeline.paused()
    rewind()
    if (wasPlaying) timeline?.time(time).play()
  }

  let lastWidth = 0
  const handleResize = (): void => {
    if (window.innerWidth === lastWidth) {
      scheduleCheck()
      return
    }
    lastWidth = window.innerWidth
    remeasure()
  }

  onMounted(() => {
    lastWidth = window.innerWidth
    document.fonts?.ready.then(remeasure)
  })
  watch(motionAllowed, allowed => {
    if (!isActive()) return
    if (allowed) rewind()
    else stop()
  })
  watch(isActive, active => {
    if (!active) stop()
  })
  useEventListener('scroll', scheduleCheck, { passive: true })
  useEventListener('resize', handleResize)
  onBeforeUnmount(() => {
    cancelAnimationFrame(pendingCheck)
    stop()
  })

  return { isPlaying, motionAllowed, rewind, stop, toggle, skipTo }
}
