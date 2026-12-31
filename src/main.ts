import './assets/main.css'
import { createWebHistory } from 'vue-router'
import { createSiteApp } from './app'
import { trackContactClicks } from './plugins/contactTracking'
import { syncPageHead } from './plugins/pageHead'
import { rememberEntryPage } from './plugins/pageViews'

const container = document.querySelector<HTMLElement>('#app')!
/** Route whose HTML the build already wrote inside the container, if any. */
const prerenderedRoute = container.dataset.page
const { app, router } = createSiteApp({
  history: createWebHistory(import.meta.env.BASE_URL),
  isPrerendered: prerenderedRoute !== undefined
})

syncPageHead(router)
trackContactClicks()

// The page chunk must be ready before Vue takes over the HTML that is already there.
void router.isReady().then(() => {
  const isOtherPage = prerenderedRoute !== router.currentRoute.value.name
  if (isOtherPage) container.replaceChildren()

  rememberEntryPage()

  app.mount(container)
})
