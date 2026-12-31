import { createApp, createSSRApp, type App as VueApp } from 'vue'
import { createPinia } from 'pinia'
import type { Router, RouterHistory } from 'vue-router'
import App from './App.vue'
import { vReveal } from './directives/reveal'
import i18n from './plugins/i18n'
import { createSiteRouter } from './router'

interface SiteAppOptions {
  history: RouterHistory
  /** The page already has its HTML, or is being turned into HTML. */
  isPrerendered: boolean
}

/** Builds the application the same way for the browser and for the build-time rendering. */
export function createSiteApp({ history, isPrerendered }: SiteAppOptions): {
  app: VueApp
  router: Router
} {
  const app = isPrerendered ? createSSRApp(App) : createApp(App)
  const router = createSiteRouter(history)

  app.use(createPinia())
  app.use(router)
  app.use(i18n)
  app.directive('reveal', vReveal)

  return { app, router }
}
