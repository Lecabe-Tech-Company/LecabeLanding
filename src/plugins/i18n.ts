import { createI18n } from 'vue-i18n'
import pt from '../locales/pt.json'
import en from '../locales/en.json'

/** The landing is also rendered at build time, where there is no localStorage. */
const savedLocale = typeof localStorage === 'undefined' ? null : localStorage.getItem('locale')

/**
 * I18n plugin configuration for multi-language support
 * Supports: Portuguese (pt), English (en)
 */
const i18n = createI18n({
  legacy: false,
  locale: savedLocale || 'pt',
  fallbackLocale: 'pt',
  messages: {
    pt,
    en
  },
  globalInjection: true
})

export default i18n

