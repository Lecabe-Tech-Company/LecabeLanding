<script setup lang="ts">
import { whatsappLinks } from '@/data/landing/contact'

withDefaults(
  defineProps<{
    href?: string
    variant?: 'solid' | 'outlined' | 'light' | 'compact'
  }>(),
  { href: whatsappLinks.general, variant: 'solid' }
)
</script>

<template>
  <a
    class="cta"
    :class="`cta--${variant}`"
    :href="href"
    target="_blank"
    rel="noopener noreferrer"
  >
    <svg
      v-if="variant !== 'compact'"
      class="cta__icon"
      viewBox="0 0 24 24"
      aria-hidden="true"
    >
      <path d="M3 3H21V17H11L5 22V17H3Z" />
      <path
        class="cta__dots"
        d="M7.5 10h.01M12 10h.01M16.5 10h.01"
      />
    </svg>
    <slot />
  </a>
</template>
