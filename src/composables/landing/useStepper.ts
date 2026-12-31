import { ref, type Ref } from 'vue'
import { useSwipe } from '@vueuse/core'
import { useIsPhone } from './useIsPhone'

interface StepperOptions {
  /** Area that reacts to a horizontal swipe on phones. */
  area: Ref<HTMLElement | null>
  /** Runs before the visitor moves by themselves, e.g. to stop an animation. */
  onTakeOver?: () => void
}

const SWIPE_DISTANCE = 40
/** A swipe counts only when it is clearly more horizontal than vertical. */
const HORIZONTAL_RATIO = 1.5

/** Keeps track of the step in view when only one fits on the screen. */
export function useStepper(count: number, { area, onTakeOver }: StepperOptions) {
  const isPhone = useIsPhone()
  const current = ref(0)

  const goTo = (index: number): void => {
    if (index < 0 || index >= count) return
    onTakeOver?.()
    current.value = index
  }

  const { lengthX, lengthY } = useSwipe(area, {
    threshold: SWIPE_DISTANCE,
    onSwipeEnd() {
      const isHorizontal = Math.abs(lengthX.value) > Math.abs(lengthY.value) * HORIZONTAL_RATIO
      if (!isPhone.value || !isHorizontal || Math.abs(lengthX.value) <= SWIPE_DISTANCE) return
      goTo(current.value + (lengthX.value > 0 ? 1 : -1))
    }
  })

  return { current, isPhone, goTo }
}
