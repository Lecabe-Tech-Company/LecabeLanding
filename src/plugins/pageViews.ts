import type { Router } from 'vue-router'
import { NOT_FOUND_ROUTE } from '@/router'
import { measuredAddress, withCampaignOf } from '@/utils/measuredAddress'

/** What Google Analytics receives about the page on the screen. */
export interface PageView {
  page_location: string
  page_title: string
  page_referrer: string
}

/** Unknown addresses share this one, since the visitor may have typed anything there. */
const NOT_FOUND_PATH = '/404'

let entryAddress: URL | null = null

const currentAddress = (): URL => new URL(window.location.href)

/** Keeps where the visit began, for visitors who accept the measurement some pages later. */
export const rememberEntryPage = (): void => {
  entryAddress = currentAddress()
}

/** Turns the page on the screen into what may be reported about it. */
const pageViewAt = (router: Router, url: URL): PageView => {
  const addressOf = (page: URL): string => {
    const isKnown = router.resolve(page.pathname).name !== NOT_FOUND_ROUTE
    return measuredAddress(isKnown ? page : new URL(NOT_FOUND_PATH + page.search, page))
  }

  /** Another page of this site may have been the previous one, when the browser reloads. */
  const referrerAddress = (): string => {
    if (!document.referrer) return ''
    const referrer = new URL(document.referrer)
    return referrer.origin === window.location.origin ? addressOf(referrer) : document.referrer
  }

  return {
    page_location: addressOf(url),
    page_title: document.title,
    page_referrer: referrerAddress()
  }
}

/** The page where the measurement starts, with the campaign tags the visit arrived with. */
export const startingPageView = (router: Router): PageView => {
  const current = currentAddress()
  return pageViewAt(router, entryAddress ? withCampaignOf(entryAddress, current) : current)
}

/** Reports each page opened from now on. */
export const reportNextPages = (router: Router, report: (view: PageView) => void): void => {
  router.afterEach((to, from, failure) => {
    // Moving to a section of the same page is not a new visit.
    if (!failure && to.path !== from.path) report(pageViewAt(router, currentAddress()))
  })
}
