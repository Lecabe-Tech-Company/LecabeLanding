import { watch } from 'vue'
import type { RouteLocationNormalized, Router } from 'vue-router'
import { applyPageHead } from '@/utils/pageHead'
import i18n, { translate } from './i18n'

/** Keeps title, description and structured data in step with the open page and its language. */
export const syncPageHead = (router: Router): void => {
  const apply = ({ meta }: RouteLocationNormalized): void => {
    if (meta.head) applyPageHead(meta.head(translate))
  }

  router.afterEach((to, from, failure) => {
    const isSamePage = to.path === from.path && from.matched.length > 0
    if (!failure && !isSamePage) apply(to)
  })
  watch(i18n.global.locale, () => apply(router.currentRoute.value))
}
