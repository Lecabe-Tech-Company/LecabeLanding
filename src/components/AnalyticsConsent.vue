<script setup lang="ts">
import { useRouter } from 'vue-router'
import { useAnalyticsConsent } from '@/composables/useAnalyticsConsent'
import { enableAnalytics } from '@/plugins/analytics'

defineProps<{
  /** Pages with their own way to reopen the banner do not need the floating button. */
  hideReopenButton?: boolean
}>()

const router = useRouter()
const { isBannerOpen, currentChoice, openBanner, choose } = useAnalyticsConsent()

const savedChoice = currentChoice()
if (savedChoice === null) openBanner()
if (savedChoice === 'accepted') enableAnalytics(router)
</script>

<template>
  <div v-if="isBannerOpen" role="region" aria-label="Preferências de cookies" class="fixed bottom-4 left-4 right-4 z-[100] mx-auto max-w-2xl rounded-xl border border-gray-200 bg-white p-4 shadow-2xl sm:p-5 dark:border-gray-700 dark:bg-[#1e202d]">
    <p class="mb-2 font-semibold text-gray-900 dark:text-white">Privacidade e análise de visitas</p>
    <p class="mb-3 text-sm sm:mb-4 text-gray-700 dark:text-gray-300">
      Usamos o Google Analytics para entender visitas e melhorar nossos serviços apenas com sua autorização.
      Você pode recusar ou alterar sua escolha a qualquer momento.
      <RouterLink to="/politica-de-privacidade" class="underline">Política de privacidade</RouterLink>.
    </p>
    <div class="flex flex-wrap gap-3">
      <button type="button" class="rounded-lg bg-brand-primary px-4 py-2 font-medium text-white" @click="choose('accepted', router)">Aceitar analytics</button>
      <button type="button" class="rounded-lg border border-gray-400 px-4 py-2 text-gray-900 dark:text-white" @click="choose('rejected', router)">Recusar</button>
    </div>
  </div>
  <button v-else-if="!hideReopenButton" type="button" class="fixed bottom-3 left-3 z-[99] rounded-lg border border-gray-300 bg-white px-3 py-2 text-xs text-gray-800 shadow-lg dark:border-gray-700 dark:bg-[#1e202d] dark:text-white" @click="openBanner">
    Privacidade
  </button>
</template>
