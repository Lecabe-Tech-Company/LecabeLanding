/** Cookies that Google Analytics writes: `_ga` and one `_ga_<property>` for each property. */
const ANALYTICS_COOKIE = /^_ga(_|$)/

const EXPIRED = 'expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/'

/** The host and each of its parents: "www.site.com", "site.com" and "com". */
const domainsOf = (host: string): string[] =>
  host.split('.').map((_label, index, labels) => labels.slice(index).join('.'))

/**
 * Deletes the analytics cookies of this site. A cookie only leaves when the
 * domain matches the one that wrote it, and Google picks the widest domain the
 * browser accepts, so every candidate is tried.
 */
export const clearAnalyticsCookies = (): void => {
  const names = document.cookie
    .split(';')
    .map((cookie) => cookie.split('=')[0].trim())
    .filter((name) => ANALYTICS_COOKIE.test(name))

  names.forEach((name) => {
    document.cookie = `${name}=; ${EXPIRED}`
    domainsOf(window.location.hostname).forEach((domain) => {
      document.cookie = `${name}=; ${EXPIRED}; domain=${domain}`
    })
  })
}
