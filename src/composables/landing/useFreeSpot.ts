import { onBeforeUnmount, onMounted, ref, watch, type Ref } from 'vue'
import { useEventListener } from '@vueuse/core'
import { useRoute } from 'vue-router'

const MARGIN = 6
const STEP = 4
const MAX_LIFT = 260
const MAX_LIFT_RATIO = 0.34

/** Controls and drawings that must stay visible; drawings opt in with `data-keep-clear`. */
const CONTROLS = 'main :is(a, button, input), footer a, [data-keep-clear]'
const IGNORED_TEXT = 'script, style, svg, .visually-hidden, .skip-to-main, .whatsapp-float'

const textNodes = (root: Element): Text[] => {
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, node =>
    node.textContent?.trim() && !node.parentElement?.closest(IGNORED_TEXT)
      ? NodeFilter.FILTER_ACCEPT
      : NodeFilter.FILTER_REJECT
  )
  const nodes: Text[] = []
  while (walker.nextNode()) nodes.push(walker.currentNode as Text)
  return nodes
}

/**
 * Finds a place for a floating button where it covers no text, control or
 * drawing. Once the page stops, it looks upwards from the corner; when there is
 * no free place nearby, the button steps aside.
 */
export function useFreeSpot(button: Ref<HTMLElement | null>, root: () => Element | null) {
  const route = useRoute()
  const lift = ref(0)
  const isHidden = ref(false)
  let timer = 0

  const findSpot = (): void => {
    const element = button.value
    const page = root()
    if (!element || !page) return

    const { offsetLeft: left, offsetTop: top, offsetWidth: size } = element
    const maxLift = Math.min(MAX_LIFT, window.innerHeight * MAX_LIFT_RATIO)

    const isInColumn = (box: DOMRect): boolean =>
      box.width > 0 &&
      box.right > left - MARGIN &&
      box.left < left + size + MARGIN &&
      box.bottom > top - maxLift - MARGIN &&
      box.top < top + size + MARGIN

    const range = document.createRange()
    const obstacles = [...page.querySelectorAll(CONTROLS)]
      .map(control => control.getBoundingClientRect())
      .filter(isInColumn)
    textNodes(page).forEach(node => {
      if (!isInColumn(node.parentElement!.getBoundingClientRect())) return
      range.selectNodeContents(node)
      obstacles.push(...[...range.getClientRects()].filter(isInColumn))
    })

    const isBlocked = (candidate: number): boolean =>
      obstacles.some(
        box =>
          box.bottom > top - candidate - MARGIN && box.top < top - candidate + size + MARGIN
      )

    let candidate = 0
    while (candidate <= maxLift && isBlocked(candidate)) candidate += STEP
    isHidden.value = candidate > maxLift
    if (!isHidden.value) lift.value = candidate
  }

  const schedule = (delay = 150): void => {
    window.clearTimeout(timer)
    timer = window.setTimeout(findSpot, delay)
  }

  useEventListener('scroll', () => schedule(), { passive: true })
  useEventListener('resize', () => schedule())
  // Tabs, questions and steps change the layout a moment after the click.
  useEventListener('click', () => schedule(380))
  watch(
    () => route.name,
    () => schedule()
  )
  onMounted(() => schedule(0))
  onBeforeUnmount(() => window.clearTimeout(timer))

  return { lift, isHidden }
}
