<script setup lang="ts">
import { onMounted, watch } from 'vue'
import { useMounted } from '@vueuse/core'
import { useI18n } from 'vue-i18n'
import { RouterView, useRoute } from 'vue-router'
import AnalyticsConsent from './components/AnalyticsConsent.vue'
import { useThemeStore } from './stores/theme'

const themeStore = useThemeStore()
const route = useRoute()
const { locale } = useI18n()
const isMounted = useMounted()

onMounted(() => {
  themeStore.initTheme()
  locale.value = localStorage.getItem('locale') || 'pt'

  watch(
    () => route.meta.lang ?? locale.value,
    language => {
      document.documentElement.lang = language
    },
    { immediate: true }
  )
})
</script>

<template>
  <RouterView />
  <AnalyticsConsent
    v-if="isMounted"
    :hide-reopen-button="route.meta.isLanding"
  />
</template>
