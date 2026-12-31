<script setup lang="ts">
import { onMounted, watch } from 'vue'
import { useMounted } from '@vueuse/core'
import { useI18n } from 'vue-i18n'
import { RouterView, useRoute } from 'vue-router'
import AnalyticsConsent from './components/AnalyticsConsent.vue'
import ConsentReopenButton from './components/ConsentReopenButton.vue'
import { useLocaleStore } from './stores/locale'
import { useThemeStore } from './stores/theme'

const themeStore = useThemeStore()
const localeStore = useLocaleStore()
const route = useRoute()
const { locale } = useI18n()
const isMounted = useMounted()

onMounted(() => {
  themeStore.initTheme()
  localeStore.initLocale()
  locale.value = localeStore.currentLocale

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
  <!-- First in the page, so the keyboard reaches the choice before the content the banner covers. -->
  <AnalyticsConsent v-if="isMounted" />
  <RouterView />
  <!-- The landing footer already offers the same choice. -->
  <ConsentReopenButton v-if="isMounted && !route.meta.isLanding" />
</template>
