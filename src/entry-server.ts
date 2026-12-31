import { createMemoryHistory } from 'vue-router'
import { renderToString, type SSRContext } from 'vue/server-renderer'
import { createSiteApp } from './app'
import { translate } from './plugins/i18n'
import { NOT_FOUND_ROUTE } from './router'
import { pageUrl, renderPageHead } from './utils/pageHead'

export interface RenderedPage {
  /** Route name, so the browser knows which page the HTML belongs to. */
  name: string
  /** Where the page is saved, relative to the build output. */
  file: string
  /** Address for the sitemap. Missing on pages that stay out of search results. */
  url?: string
  head: string
  body: string
  /** Fonts used by the text that shows first. */
  fonts: string[]
  /** Source modules the page used; the build turns them into style and script links. */
  modules: string[]
}

const LANDING_FONTS = ['/assets/fonts/funnel-display.woff2', '/assets/fonts/funnel-sans.woff2']
const SITE_FONTS = ['/assets/fonts/Axiforma-Regular.woff2', '/assets/fonts/Axiforma-Bold.woff2']

/** Hosting services answer unknown addresses with this file and the 404 status. */
const NOT_FOUND_PAGE = { path: '/404', file: '404.html' }

const createApp = () => createSiteApp({ history: createMemoryHistory(), isPrerendered: true })

const renderPage = async (path: string, file: string): Promise<RenderedPage> => {
  const { app, router } = createApp()
  await router.push(path)
  await router.isReady()

  const { name, meta } = router.currentRoute.value
  const head = meta.head!(translate)
  const context: SSRContext = {}
  const body = await renderToString(app, context)
  return {
    name: String(name),
    file,
    url: head.path && pageUrl(head.path),
    head: renderPageHead(head),
    body,
    fonts: meta.isLanding ? LANDING_FONTS : SITE_FONTS,
    modules: [...(context.modules as Set<string>)]
  }
}

/** Renders every page that declares its head in the router. */
export const renderStaticPages = (): Promise<RenderedPage[]> => {
  const targets = createApp()
    .router.getRoutes()
    .filter(({ meta }) => meta.head)
    .map(({ name, path }) =>
      name === NOT_FOUND_ROUTE
        ? NOT_FOUND_PAGE
        : { path, file: `${path}/index.html`.replace(/^\/+/, '') }
    )
  return Promise.all(targets.map(({ path, file }) => renderPage(path, file)))
}
