/** Cookies that Google Analytics writes: `_ga` and one `_ga_<property>` for each property. */
const ANALYTICS_COOKIE = /^_ga(_|$)/

/** Cookies that Google writes for ads. The site has no ads, so any of them is a leftover. */
const AD_COOKIE = /^_gcl_/

const EXPIRED = 'expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/'

/** The host and each of its parents: "www.site.com", "site.com" and "com". */
const domainsOf = (host: string): string[] =>
  host.split('.').map((_label, index, labels) => labels.slice(index).join('.'))

/**
 * Deletes the cookies of this site whose name matches. A cookie only leaves when
 * the domain matches the one that wrote it, and Google picks the widest domain
 * the browser accepts, so every candidate is tried.
 */
const clearCookies = (pattern: RegExp): void => {
  const names = document.cookie
    .split(';')
    .map((cookie) => cookie.split('=')[0].trim())
    .filter((name) => pattern.test(name))

  names.forEach((name) => {
    document.cookie = `${name}=; ${EXPIRED}`
    domainsOf(window.location.hostname).forEach((domain) => {
      document.cookie = `${name}=; ${EXPIRED}; domain=${domain}`
    })
  })
}

export const clearAnalyticsCookies = (): void => clearCookies(ANALYTICS_COOKIE)

export const clearAdCookies = (): void => clearCookies(AD_COOKIE)
