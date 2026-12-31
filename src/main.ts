import './assets/main.css'
import { createWebHistory } from 'vue-router'
import { createSiteApp } from './app'

const container = document.querySelector('#app')!
const servedPath = window.location.pathname
const { app, router } = createSiteApp({
  history: createWebHistory(import.meta.env.BASE_URL),
  isPrerendered: container.hasChildNodes()
})

// The page chunk must be ready before Vue takes over the HTML that is already there.
void router.isReady().then(() => {
  const wasRedirected = router.currentRoute.value.path !== servedPath
  if (wasRedirected) container.replaceChildren()

  app.mount(container)
})
