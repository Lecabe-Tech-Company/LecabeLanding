import { createI18n } from 'vue-i18n'
import type { Translate } from '@/utils/pageHead'
import pt from '../locales/pt.json'
import en from '../locales/en.json'

/**
 * Always starts in Portuguese, the language of the HTML written at build time.
 * The visitor's saved choice is applied once the page is running (see App.vue).
 */
const i18n = createI18n({
  legacy: false,
  locale: 'pt',
  fallbackLocale: 'pt',
  messages: {
    pt,
    en
  },
  globalInjection: true
})

/** Translation outside components. */
export const translate: Translate = key => i18n.global.t(key)

export default i18n
