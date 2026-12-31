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

/**
 * Reports the page the visit began on, the current one when it is another, and
 * each page opened from then on. The first carries the campaign tags.
 */
export const reportPageViews = (router: Router, report: (view: PageView) => void): void => {
  const addressOf = (url: URL): string => {
    const isKnown = router.resolve(url.pathname).name !== NOT_FOUND_ROUTE
    return measuredAddress(isKnown ? url : new URL(NOT_FOUND_PATH, url))
  }

  /** Another page of this site may have been the previous one, when the browser reloads. */
  const referrerAddress = (): string => {
    if (!document.referrer) return ''
    const url = new URL(document.referrer)
    return url.origin === window.location.origin ? addressOf(url) : document.referrer
  }

  const reportPage = ({ url, title }: OpenPage): void =>
    report({
      page_location: addressOf(url),
      page_title: title,
      page_referrer: referrerAddress()
    })

  const current = currentPage()
  const entry = entryPage ?? current
  reportPage(entry)
  if (entry.url.pathname !== current.url.pathname) reportPage(current)

  router.afterEach((to, from, failure) => {
    // Moving to a section of the same page is not a new visit.
    if (!failure && to.path !== from.path) reportPage(currentPage())
  })
}
