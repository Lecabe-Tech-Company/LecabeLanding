import { ref } from 'vue'
import { getAnalyticsConsent, setAnalyticsConsent, type AnalyticsConsent } from '@/plugins/analytics'
import type { Router } from 'vue-router'

const isBannerOpen = ref(false)

/** Shares the consent banner, so any page can offer a way to change the choice. */
export function useAnalyticsConsent() {
  const openBanner = (): void => {
    isBannerOpen.value = true
  }

  const choose = (choice: Exclude<AnalyticsConsent, null>, router: Router): void => {
    setAnalyticsConsent(choice, router)
    isBannerOpen.value = false
  }

  return { isBannerOpen, currentChoice: getAnalyticsConsent, openBanner, choose }
}
