<script setup lang="ts">
import { ref, watch } from 'vue'
import { useRouter } from 'vue-router'
import { useAnalyticsConsent } from '@/composables/useAnalyticsConsent'
import { enableAnalytics } from '@/plugins/analytics'

const router = useRouter()
const banner = ref<HTMLElement | null>(null)
const { isBannerOpen, opener, currentChoice, openBanner, choose } = useAnalyticsConsent()

const savedChoice = currentChoice()
if (savedChoice === null) openBanner()
if (savedChoice === 'accepted') enableAnalytics(router)

// Only when the visitor asked for it: on the first visit the banner does not take the focus.
watch(
  opener,
  control => {
    if (control) banner.value?.focus({ preventScroll: true })
  },
  { flush: 'post' }
)

/** One look for both answers, so neither of them is easier to pick. */
const BUTTON_STYLE =
  'min-h-11 rounded-lg bg-brand-primary px-4 py-2 font-medium text-white transition-colors ' +
  'hover:bg-brand-dark-primary focus-visible:outline focus-visible:outline-2 ' +
  'focus-visible:outline-offset-2 focus-visible:outline-brand-primary dark:focus-visible:outline-white'
</script>

<template>
  <div
    v-if="isBannerOpen"
    ref="banner"
    role="region"
    aria-labelledby="consent-title"
    tabindex="-1"
    class="fixed inset-x-2 bottom-2 z-[100] mx-auto max-w-2xl rounded-xl border border-gray-200 bg-white p-4 shadow-2xl focus:outline-none sm:inset-x-4 sm:bottom-4 sm:p-5 dark:border-gray-700 dark:bg-[#1e202d]"
  >
    <p
      id="consent-title"
      class="mb-2 font-semibold text-gray-900 dark:text-white"
    >
      Medição de visitas
    </p>
    <p class="mb-3 text-sm text-gray-700 sm:mb-4 dark:text-gray-300">
      Com a sua autorização, usamos o Google Analytics para saber quais páginas são vistas e de onde
      partem os contatos. Ele grava cookies no seu navegador, e o Google pode tratar esses dados fora
      do Brasil. Se você recusar, nada é enviado.
      <RouterLink
        to="/politica-de-privacidade"
        class="underline"
      >
        Política de privacidade
      </RouterLink>
    </p>
    <div class="grid grid-cols-2 gap-3 sm:max-w-sm">
      <button
        type="button"
        :class="BUTTON_STYLE"
        @click="choose('accepted', router)"
      >
        Aceitar
      </button>
      <button
        type="button"
        :class="BUTTON_STYLE"
        @click="choose('rejected', router)"
      >
        Recusar
      </button>
    </div>
  </div>
</template>
