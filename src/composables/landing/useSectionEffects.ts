import { nextTick, onBeforeUnmount, onMounted, watch, type Ref } from 'vue'
import { useEventListener, useResizeObserver } from '@vueuse/core'
import { useRoute } from 'vue-router'
import { ScrollTrigger } from '@/animations/landing/gsap'
import { startSectionEffects } from '@/animations/landing/sectionEffects'

const SCROLL_SETTLE_MS = 200

/** Runs the scroll effects of the current landing page and keeps their positions up to date. */
export function useSectionEffects(root: Ref<HTMLElement | null>): void {
  const route = useRoute()
  let stopEffects: (() => void) | null = null
  let refreshTimer = 0
  let lastScrollAt = 0
  let lastHeight = 0

  const restart = (): void => {
    stopEffects?.()
    stopEffects = root.value ? startSectionEffects(root.value) : null
  }

  /** Measuring in the middle of a smooth scroll would cancel it, so wait for the page to stop. */
  const refreshWhenStill = (): void => {
    if (performance.now() - lastScrollAt < SCROLL_SETTLE_MS) {
      refreshTimer = window.setTimeout(refreshWhenStill, 120)
    } else {
      ScrollTrigger.refresh()
    }
  }

  useEventListener(
    'scroll',
    () => {
      lastScrollAt = performance.now()
    },
    { passive: true }
  )
  useResizeObserver(root, ([{ contentRect }]) => {
    if (contentRect.height === lastHeight) return
    lastHeight = contentRect.height
    window.clearTimeout(refreshTimer)
    refreshTimer = window.setTimeout(refreshWhenStill, 180)
  })

  // The router has already moved to the new page by the time its name changes.
  watch(
    () => route.name,
    () => nextTick(restart)
  )
  onMounted(() => {
    const fontsReady = document.fonts?.ready ?? Promise.resolve()
    void fontsReady.then(restart)
  })
  onBeforeUnmount(() => {
    window.clearTimeout(refreshTimer)
    stopEffects?.()
  })
}
