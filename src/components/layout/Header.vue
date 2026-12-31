<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue'
import { useRouter } from 'vue-router'
import { useI18n } from 'vue-i18n'
import { sectionIds, sectionLink } from '@/data/landing/navigation'
import { useThemeStore } from '@/stores/theme'
import LanguageSwitcher from '@/components/LanguageSwitcher.vue'
import ThemeToggle from '@/components/ThemeToggle.vue'
import MegaMenu from '@/components/MegaMenu.vue'

const { t } = useI18n()
const router = useRouter()
const themeStore = useThemeStore()
const isMenuOpen = ref(false)
const isScrolled = ref(false)

/**
 * Toggle mobile menu visibility
 */
const toggleMenu = (): void => {
  isMenuOpen.value = !isMenuOpen.value
}

/**
 * Close the mobile menu and go to another page
 */
const navigateTo = (path: string): void => {
  isMenuOpen.value = false
  router.push(path)
}

/**
 * Navigate to home page
 */
const goHome = (): void => {
  router.push('/')
}

/**
 * Track scroll position for header background
 */
const trackScroll = (): void => {
  isScrolled.value = window.scrollY > 50
}

/**
 * Setup scroll listener
 */
onMounted(() => {
  window.addEventListener('scroll', trackScroll, { passive: true })
  trackScroll() // Initial check
})

/**
 * Cleanup scroll listener
 */
onUnmounted(() => {
  window.removeEventListener('scroll', trackScroll)
})
</script>

<template>
  <header
    role="banner"
    class="sticky top-0 z-50 flex items-center justify-between whitespace-nowrap px-4 sm:px-6 lg:px-10 py-3 transition-all duration-500"
    :class="[
      isScrolled
        ? 'bg-white/95 dark:bg-brand-dark/95 backdrop-blur-xl border-b border-gray-200/50 dark:border-brand-medium-dark-primary/50 shadow-sm'
        : 'bg-transparent border-b border-transparent'
    ]"
  >
    <!-- Logo -->
    <div class="flex items-center gap-4 text-gray-900 dark:text-white">
      <button
        class="flex items-center gap-2 hover:opacity-80 transition-opacity focus:outline-none focus:ring-2 focus:ring-brand-primary dark:focus:ring-brand-light-primary rounded-lg"
        :aria-label="t('nav.goHome')"
        @click="goHome"
      >
        <img
          v-if="themeStore.isDark"
          src="/assets/logos/Logo-horizontal-degradê-branco-8.png"
          alt="Lecabe Logo"
          class="h-8 md:h-10 w-auto"
        >
        <img
          v-else
          src="/assets/logos/Logo-horizontal-degradê -preto-8.png"
          alt="Lecabe Logo"
          class="h-8 md:h-10 w-auto"
        >
      </button>
    </div>

    <!-- Desktop Navigation - Minimal -->
    <div class="hidden lg:flex flex-1 justify-end items-center gap-2">
      <MegaMenu @close-menu="isMenuOpen = false" />

      <!-- Divider -->
      <div class="w-px h-6 bg-gray-200 dark:bg-brand-medium-dark-primary/50 mx-2" />

      <!-- Language & Theme - Inline -->
      <LanguageSwitcher direction="left" />
      <ThemeToggle />
    </div>

    <!-- Mobile menu button -->
    <div class="flex lg:hidden items-center gap-2">
      <ThemeToggle />
      <button
        type="button"
        class="p-2 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-brand-medium-dark-primary rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-primary dark:focus:ring-brand-light-primary transition-colors"
        :aria-label="isMenuOpen ? t('ui.closeMenu') : t('ui.openMenu')"
        :aria-expanded="isMenuOpen"
        aria-controls="mobile-menu"
        @click="toggleMenu"
      >
        <svg
          class="h-6 w-6"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            v-if="!isMenuOpen"
            stroke-linecap="round"
            stroke-linejoin="round"
            stroke-width="2"
            d="M4 6h16M4 12h16M4 18h16"
          />
          <path
            v-else
            stroke-linecap="round"
            stroke-linejoin="round"
            stroke-width="2"
            d="M6 18L18 6M6 6l12 12"
          />
        </svg>
      </button>
    </div>

    <!-- Mobile Navigation Dropdown -->
    <Transition
      enter-active-class="transition ease-out duration-200"
      enter-from-class="opacity-0 scale-95"
      enter-to-class="opacity-100 scale-100"
      leave-active-class="transition ease-in duration-150"
      leave-from-class="opacity-100 scale-100"
      leave-to-class="opacity-0 scale-95"
    >
      <nav
        v-if="isMenuOpen"
        id="mobile-menu"
        class="absolute top-full left-0 right-0 lg:hidden bg-white/95 dark:bg-brand-dark/95 backdrop-blur-xl border-b border-gray-200/50 dark:border-brand-medium-dark-primary/50 shadow-lg"
        role="navigation"
        :aria-label="t('ui.mobileMenu')"
      >
        <div class="flex flex-col px-4 py-4 space-y-3">
          <button
            class="text-left text-gray-700 dark:text-gray-300 hover:text-brand-primary dark:hover:text-brand-light-primary py-2 transition-all font-medium focus:outline-none focus:ring-2 focus:ring-brand-primary dark:focus:ring-brand-light-primary rounded px-2"
            :aria-label="`${t('ui.navigateTo')} ${t('nav.services')}`"
            @click="navigateTo('/servicos')"
          >
            {{ t('nav.services') }}
          </button>
          <button
            class="text-left text-gray-700 dark:text-gray-300 hover:text-brand-primary dark:hover:text-brand-light-primary py-2 transition-all font-medium focus:outline-none focus:ring-2 focus:ring-brand-primary dark:focus:ring-brand-light-primary rounded px-2"
            :aria-label="`${t('ui.navigateTo')} ${t('nav.contact')}`"
            @click="navigateTo(sectionLink(sectionIds.contact))"
          >
            {{ t('nav.contact') }}
          </button>

          <div class="pt-3 border-t border-gray-200 dark:border-brand-medium-dark-primary">
            <LanguageSwitcher />
          </div>
        </div>
      </nav>
    </Transition>
  </header>
</template>

<style scoped>
/* Component-specific styles */
</style>

