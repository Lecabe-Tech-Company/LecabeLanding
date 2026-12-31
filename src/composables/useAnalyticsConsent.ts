import { nextTick, ref } from 'vue'
import {
  getAnalyticsConsent,
  setAnalyticsConsent,
  type AnalyticsConsent
} from '@/plugins/analytics'
import type { Router } from 'vue-router'

const isBannerOpen = ref(false)
/** Control that reopened the banner; the keyboard goes back to it after the choice. */
const opener = ref<HTMLElement | null>(null)

/** Shares the consent banner, so any page can offer a way to change the choice. */
export function useAnalyticsConsent() {
  const openBanner = (): void => {
    isBannerOpen.value = true
  }

  /** For a control that lets the visitor change a choice already made. */
  const reopenBanner = ({ currentTarget }: Event): void => {
    opener.value = currentTarget instanceof HTMLElement ? currentTarget : null
    openBanner()
  }

  const choose = async (choice: Exclude<AnalyticsConsent, null>, router: Router): Promise<void> => {
    setAnalyticsConsent(choice, router)
    isBannerOpen.value = false

    await nextTick()
    opener.value?.focus({ preventScroll: true })
    opener.value = null
  }

  return {
    isBannerOpen,
    opener,
    currentChoice: getAnalyticsConsent,
    openBanner,
    reopenBanner,
    choose
  }
}
