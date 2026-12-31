import { computed, type ComputedRef } from 'vue'
import { useMediaQuery, useMounted } from '@vueuse/core'

/**
 * Whether the page may animate. It is false while the page is rendered at build
 * time, so the markup served without JavaScript is always the finished state.
 */
export function useMotionAllowed(): ComputedRef<boolean> {
  const isMounted = useMounted()
  const prefersReducedMotion = useMediaQuery('(prefers-reduced-motion: reduce)')
  return computed(() => isMounted.value && !prefersReducedMotion.value)
}
