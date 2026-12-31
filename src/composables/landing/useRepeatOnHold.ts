import { onBeforeUnmount } from 'vue'

const HOLD_DELAY_MS = 380
const REPEAT_EVERY_MS = 90

/** Listeners for a button that acts once per click and keeps acting while it is held down. */
export function useRepeatOnHold(action: () => void) {
  let holdTimer = 0
  let repeatTimer = 0
  let hasRepeated = false

  const release = (): void => {
    window.clearTimeout(holdTimer)
    window.clearInterval(repeatTimer)
  }

  const hold = (): void => {
    hasRepeated = false
    holdTimer = window.setTimeout(() => {
      hasRepeated = true
      repeatTimer = window.setInterval(action, REPEAT_EVERY_MS)
    }, HOLD_DELAY_MS)
  }

  /** The click that ends a long press has already been served by the repetition. */
  const click = ({ detail }: MouseEvent): void => {
    const isKeyboardClick = detail === 0
    if (isKeyboardClick || !hasRepeated) action()
    hasRepeated = false
  }

  onBeforeUnmount(() => {
    if (typeof window !== 'undefined') release()
  })

  return {
    click,
    pointerdown: hold,
    pointerup: release,
    pointerleave: release,
    pointercancel: release
  }
}
