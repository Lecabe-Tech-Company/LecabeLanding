<script setup lang="ts">
import { useAnalyticsConsent } from '@/composables/useAnalyticsConsent'

const { isBannerOpen, reopenBanner } = useAnalyticsConsent()
</script>

<template>
  <!-- Stays in the page while the banner is open, so the focus has where to return. -->
  <button
    v-show="!isBannerOpen"
    type="button"
    class="fixed bottom-3 left-3 z-[99] rounded-lg border border-gray-300 bg-white px-3 py-2 text-xs text-gray-800 shadow-lg dark:border-gray-700 dark:bg-[#1e202d] dark:text-white"
    @click="reopenBanner"
  >
    Privacidade
  </button>
</template>
