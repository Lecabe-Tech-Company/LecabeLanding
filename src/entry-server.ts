import { createMemoryHistory } from 'vue-router'
import { renderToString, type SSRContext } from 'vue/server-renderer'
import { createSiteApp } from './app'
import { renderPageHead } from './utils/pageHead'

export interface RenderedPage {
  path: string
  head: string
  body: string
  /** Source modules the page used; the build turns them into style and script links. */
  modules: string[]
}

const createApp = () => createSiteApp({ history: createMemoryHistory(), isPrerendered: true })

const renderPage = async (path: string): Promise<RenderedPage> => {
  const { app, router } = createApp()
  await router.push(path)
  await router.isReady()

  const context: SSRContext = {}
  const body = await renderToString(app, context)
  return {
    path,
    head: renderPageHead(router.currentRoute.value.meta.head!),
    body,
    modules: [...(context.modules as Set<string>)]
  }
}

/** Renders every page that declares its head in the router. */
export const renderStaticPages = (): Promise<RenderedPage[]> => {
  const paths = createApp()
    .router.getRoutes()
    .flatMap(({ meta }) => meta.head?.path ?? [])
  return Promise.all(paths.map(renderPage))
}
