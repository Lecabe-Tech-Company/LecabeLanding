import { onMounted, ref, type Ref } from 'vue'
import { useEventListener } from '@vueuse/core'
import { useMotionAllowed } from './useMotionAllowed'

const SIDE_PADDING = 20

/**
 * Cards that slide sideways on phones. The scroll is the browser's own; this
 * only reports which card is in view and moves to another one on request.
 */
export function useSnapList(list: Ref<HTMLElement | null>) {
  const motionAllowed = useMotionAllowed()
  const current = ref(0)
  /** A list that scrolls must be reachable by keyboard. */
  const isScrollable = ref(false)

  const offsetOf = (element: HTMLElement, card: Element): number =>
    (card as HTMLElement).offsetLeft - element.offsetLeft - SIDE_PADDING

  const findCurrent = (element: HTMLElement): number => {
    const cards = [...element.children]
    const furthest = element.scrollWidth - element.clientWidth
    if (furthest < 2) return 0
    if (element.scrollLeft >= furthest - 4) return cards.length - 1
    const distances = cards.map(card => Math.abs(offsetOf(element, card) - element.scrollLeft))
    return distances.indexOf(Math.min(...distances))
  }

  const update = (): void => {
    if (!list.value) return
    current.value = findCurrent(list.value)
    isScrollable.value = list.value.scrollWidth > list.value.clientWidth + 2
  }

  const goTo = (index: number): void => {
    const card = list.value?.children[index]
    if (!list.value || !card) return
    list.value.scrollTo({
      left: offsetOf(list.value, card),
      behavior: motionAllowed.value ? 'smooth' : 'instant'
    })
  }

  useEventListener(list, 'scroll', () => requestAnimationFrame(update), { passive: true })
  useEventListener('resize', update)
  onMounted(update)

  return { current, isScrollable, goTo }
}
