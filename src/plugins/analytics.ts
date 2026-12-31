import type { Router } from 'vue-router'
import { SITE_URL } from '@/utils/pageHead'
import { clearAdCookies, clearAnalyticsCookies } from './analyticsCookies'
import { startingPageView, reportNextPages } from './pageViews'

type AnalyticsWindow = Window & {
  dataLayer?: IArguments[]
  gtag?: (...args: unknown[]) => void
}

const measurementId = (import.meta.env.VITE_GA_MEASUREMENT_ID || 'G-LG0SBB77X6').trim()
const consentKey = 'lecabe_analytics_consent'
const LATE_COOKIE_MS = 3000
let initialized = false

export type AnalyticsConsent = 'accepted' | 'rejected' | null

/** Consent is opt-in: analytics scripts and events never load before acceptance. */
export function getAnalyticsConsent(): AnalyticsConsent {
  try {
    const value = localStorage.getItem(consentKey)
    return value === 'accepted' || value === 'rejected' ? value : null
  } catch {
    return null
  }
}

/**
 * Google's own switch for this property. While it is on, gtag.js sends nothing;
 * denying consent alone would still send anonymous pings.
 */
function setCollectionBlocked(isBlocked: boolean): void {
  Object.assign(window, { [`ga-disable-${measurementId}`]: isBlocked })
}

/** Saves user choice, enabling tracking only for explicit acceptance. */
export function setAnalyticsConsent(choice: Exclude<AnalyticsConsent, null>, router: Router): void {
  try {
    localStorage.setItem(consentKey, choice)
  } catch {
    // If storage is blocked, acceptance applies only for this session.
  }

  const isAccepted = choice === 'accepted'
  setCollectionBlocked(!isAccepted)

  if (initialized) {
    // An existing script cannot be unloaded safely, so it is told to stop.
    ;(window as AnalyticsWindow).gtag?.('consent', 'update', {
      analytics_storage: isAccepted ? 'granted' : 'denied'
    })
  } else if (isAccepted) {
    enableAnalytics(router)
  }

  if (!isAccepted) removeAnalyticsCookies()
}

/** Resumes analytics for a visitor who accepted before; keeps a refusal clean. */
export function restoreAnalyticsConsent(router: Router): void {
  clearAdCookies()
  const choice = getAnalyticsConsent()
  if (choice === 'accepted') enableAnalytics(router)
  if (choice === 'rejected') clearAnalyticsCookies()
}

/** Clears twice: a page already open with Google's script may still write its last cookie. */
function removeAnalyticsCookies(): void {
  clearAnalyticsCookies()
  window.setTimeout(() => {
    if (getAnalyticsConsent() === 'rejected') clearAnalyticsCookies()
  }, LATE_COOKIE_MS)
}

/** Records something the visitor did. Does nothing without consent. */
export function trackEvent(name: string, parameters: Record<string, string> = {}): void {
  if (getAnalyticsConsent() !== 'accepted') return
  ;(window as AnalyticsWindow).gtag?.('event', name, parameters)
}

/** Previews and local copies stay out of the reports. */
const isPublishedSite = (): boolean => window.location.origin === SITE_URL

const canMeasure = (): boolean =>
  isPublishedSite() &&
  getAnalyticsConsent() === 'accepted' &&
  /^G-[A-Z0-9]+$/i.test(measurementId)

/** Initializes GA4 only once, on the published site and after consent; tracks SPA route changes. */
export function enableAnalytics(router: Router): void {
  if (initialized || !canMeasure()) return

  initialized = true
  const analyticsWindow = window as AnalyticsWindow
  analyticsWindow.dataLayer = analyticsWindow.dataLayer ?? []
  analyticsWindow.gtag = function () {
    // Google's script only runs commands stored as an `arguments` object and ignores plain arrays.
    // eslint-disable-next-line prefer-rest-params
    analyticsWindow.dataLayer?.push(arguments)
  }

  // The visitor only agrees to the measurement. The site has no ads, so that part stays off.
  analyticsWindow.gtag('consent', 'default', {
    analytics_storage: 'granted',
    ad_storage: 'denied',
    ad_user_data: 'denied',
    ad_personalization: 'denied'
  })
  // Google's tag counts the page where it loads by itself, whatever `send_page_view` says.
  // It only obeys an address set before the start; one given to `config` arrives too late.
  analyticsWindow.gtag('set', startingPageView(router))
  analyticsWindow.gtag('js', new Date())
  analyticsWindow.gtag('config', measurementId)

  const script = document.createElement('script')
  script.async = true
  script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(measurementId)}`
  document.head.appendChild(script)

  reportNextPages(router, view => {
    // Every later event, like a click on a contact link, inherits this address.
    analyticsWindow.gtag?.('set', view)
    trackEvent('page_view')
  })
}
