<script setup lang="ts">
import { useI18n } from 'vue-i18n'
import Footer from '@/components/layout/Footer.vue'
import Header from '@/components/layout/Header.vue'

const { t } = useI18n()
</script>

<template>
  <div class="min-h-screen flex flex-col transition-colors duration-300">
    <a
      href="#main-content"
      class="skip-to-main"
    >
      {{ t('accessibility.skipToContent') }}
    </a>

    <Header />
    <main
      id="main-content"
      class="flex-grow"
      role="main"
      tabindex="-1"
    >
      <RouterView />
    </main>
    <Footer />
  </div>
</template>
