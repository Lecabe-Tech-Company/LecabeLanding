import './assets/main.css'
import { createWebHistory } from 'vue-router'
import { createSiteApp } from './app'

const container = document.querySelector<HTMLElement>('#app')!
/** Address whose HTML the build already wrote inside the container, if any. */
const prerenderedPath = container.dataset.page
const { app, router } = createSiteApp({
  history: createWebHistory(import.meta.env.BASE_URL),
  isPrerendered: prerenderedPath !== undefined
})

// The page chunk must be ready before Vue takes over the HTML that is already there.
void router.isReady().then(() => {
  const isOtherPage = prerenderedPath !== router.currentRoute.value.path.replace(/(.)\/$/, '$1')
  if (isOtherPage) container.replaceChildren()

  app.mount(container)
})
