<script setup lang="ts">
import { useI18n } from 'vue-i18n'
import TechBackground from '@/components/TechBackground.vue'

const { t } = useI18n()
</script>

<template>
  <div class="flex flex-1 flex-col relative">
    <TechBackground />

    <section class="mx-auto flex min-h-[60vh] w-full max-w-3xl flex-col items-center justify-center gap-6 px-6 py-16 text-center">
      <h1 class="text-4xl font-bold text-gray-900 md:text-5xl dark:text-white">
        {{ t('notFound.title') }}
      </h1>
      <p class="text-lg text-gray-600 dark:text-gray-300">
        {{ t('notFound.description') }}
      </p>
      <div class="flex flex-wrap items-center justify-center gap-4">
        <RouterLink
          to="/"
          class="rounded-xl bg-brand-primary px-8 py-4 font-bold text-white transition-colors hover:bg-brand-dark-primary"
        >
          {{ t('notFound.home') }}
        </RouterLink>
        <RouterLink
          to="/servicos"
          class="px-4 py-4 font-semibold text-brand-primary underline-offset-4 hover:underline dark:text-brand-light-primary"
        >
          {{ t('notFound.services') }}
        </RouterLink>
      </div>
    </section>
  </div>
</template>
