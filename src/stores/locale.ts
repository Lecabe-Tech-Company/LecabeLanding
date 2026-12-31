import { ref } from 'vue'
import { defineStore } from 'pinia'

const STORAGE_KEY = 'locale'

/**
 * Store for language/locale management
 * Supports: Portuguese (pt), English (en)
 */
export const useLocaleStore = defineStore('locale', () => {
  const currentLocale = ref('pt')

  /**
   * Available languages
   */
  const availableLocales = [
    { code: 'pt', name: 'Português', flag: '🇧🇷' },
    { code: 'en', name: 'English', flag: '🇺🇸' }
  ]

  const isAvailable = (locale: string): boolean =>
    availableLocales.some(({ code }) => code === locale)

  /**
   * Restore the language chosen in a previous visit. Runs only in the browser.
   */
  const initLocale = (): void => {
    const savedLocale = localStorage.getItem(STORAGE_KEY)
    if (savedLocale && isAvailable(savedLocale)) currentLocale.value = savedLocale
  }

  /**
   * Set the current locale
   * @param locale - Language code (pt, en)
   */
  const setLocale = (locale: string): void => {
    if (!isAvailable(locale)) {
      console.warn(`Locale ${locale} not available`)
      return
    }

    currentLocale.value = locale
    localStorage.setItem(STORAGE_KEY, locale)
  }

  /**
   * Get current locale information
   */
  const getCurrentLocaleInfo = () => {
    return availableLocales.find(l => l.code === currentLocale.value) || availableLocales[0]
  }

  return {
    currentLocale,
    availableLocales,
    initLocale,
    setLocale,
    getCurrentLocaleInfo
  }
})
