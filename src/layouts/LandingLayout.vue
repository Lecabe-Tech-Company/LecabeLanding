<script setup lang="ts">
import { ref } from 'vue'
import LandingFooter from '@/components/landing/LandingFooter.vue'
import WhatsappFloat from '@/components/landing/WhatsappFloat.vue'
import { useSectionEffects } from '@/composables/landing/useSectionEffects'
import { sectionIds } from '@/data/landing/navigation'
import '@/assets/landing/landing.css'

const root = ref<HTMLElement | null>(null)
useSectionEffects(root)
</script>

<template>
  <div
    ref="root"
    class="landing"
  >
    <a
      class="skip-to-main"
      :href="`#${sectionIds.content}`"
    >Pular para o conteúdo</a>
    <div
      class="scroll-progress"
      aria-hidden="true"
    />
    <RouterView />
    <LandingFooter />
    <WhatsappFloat />
  </div>
</template>

<style scoped>
.scroll-progress {
  position: fixed;
  inset: 0 0 auto 0;
  height: 4px;
  z-index: 7;
  background: var(--mint);
  transform: scaleX(0);
  transform-origin: 0 0;
  pointer-events: none;
}
</style>
