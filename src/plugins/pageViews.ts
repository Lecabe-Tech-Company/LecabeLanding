import type { Router } from 'vue-router'
import { NOT_FOUND_ROUTE } from '@/router'
import { measuredAddress } from '@/utils/measuredAddress'

/** What Google Analytics receives about the page on the screen. */
export interface PageView {
  page_location: string
  page_title: string
  page_referrer: string
}

interface OpenPage {
  url: URL
  title: string
}

/** Unknown addresses share this one, since the visitor may have typed anything there. */
const NOT_FOUND_PATH = '/404'

let entryPage: OpenPage | null = null

const currentPage = (): OpenPage => ({
  url: new URL(window.location.href),
  title: document.title
})

/** Keeps the page the visit began on, for visitors who accept the measurement some pages later. */
export const rememberEntryPage = (): void => {
  entryPage = currentPage()
}

/** Turns pages into what may be reported about them. */
const pageViewOf = (router: Router, { url, title }: OpenPage): PageView => {
  const addressOf = (page: URL): string => {
    const isKnown = router.resolve(page.pathname).name !== NOT_FOUND_ROUTE
    return measuredAddress(isKnown ? page : new URL(NOT_FOUND_PATH, page))
  }

  /** Another page of this site may have been the previous one, when the browser reloads. */
  const referrerAddress = (): string => {
    if (!document.referrer) return ''
    const referrer = new URL(document.referrer)
    return referrer.origin === window.location.origin ? addressOf(referrer) : document.referrer
  }

  return { page_location: addressOf(url), page_title: title, page_referrer: referrerAddress() }
}

/** The page the visit began on, which carries the campaign tags. */
export const entryPageView = (router: Router): PageView =>
  pageViewOf(router, entryPage ?? currentPage())

/** Reports the current page, when it is no longer the entry one, and each page opened from then on. */
export const reportNextPages = (router: Router, report: (view: PageView) => void): void => {
  const reportCurrentPage = (): void => report(pageViewOf(router, currentPage()))

  if (entryPage && entryPage.url.pathname !== window.location.pathname) reportCurrentPage()

  router.afterEach((to, from, failure) => {
    // Moving to a section of the same page is not a new visit.
    if (!failure && to.path !== from.path) reportCurrentPage()
  })
}
