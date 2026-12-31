<script setup lang="ts">
import { ref } from 'vue'
import { useEventListener } from '@vueuse/core'
import { mainNavigation, sectionIds, sectionLink } from '@/data/landing/navigation'
import BrandLogo from './BrandLogo.vue'
import WhatsappCta from './WhatsappCta.vue'

const isOpen = ref(false)
const toggle = ref<HTMLButtonElement | null>(null)

useEventListener('keydown', ({ key }) => {
  if (key !== 'Escape' || !isOpen.value) return
  isOpen.value = false
  toggle.value?.focus()
})
</script>

<template>
  <header
    class="landing-header wrap"
    :class="{ 'is-open': isOpen }"
    data-contact-place="menu"
  >
    <RouterLink
      :id="sectionIds.top"
      class="brand-link"
      :to="sectionLink(sectionIds.top)"
    >
      <BrandLogo />
    </RouterLink>
    <nav
      id="menu"
      aria-label="Principal"
    >
      <RouterLink
        v-for="link in mainNavigation"
        :key="link.to"
        :to="link.to"
        @click="isOpen = false"
      >
        {{ link.label }}
      </RouterLink>
    </nav>
    <WhatsappCta variant="compact">
      Falar no WhatsApp
    </WhatsappCta>
    <button
      ref="toggle"
      type="button"
      class="landing-header__toggle"
      :aria-expanded="isOpen"
      aria-controls="menu"
      @click="isOpen = !isOpen"
    >
      {{ isOpen ? 'Fechar' : 'Menu' }}
    </button>
  </header>
</template>

<style scoped>
.landing-header {
  display: flex;
  align-items: center;
  gap: 36px;
  padding-block: 20px;
}

.landing-header nav {
  display: flex;
  gap: 32px;
}

.landing-header nav a {
  text-decoration: none;
  font-weight: 500;
  padding: 12px 0;
}

.landing-header nav a:hover {
  text-decoration: underline;
  text-underline-offset: 6px;
}

.landing-header__toggle {
  display: none;
  background: none;
  border: 2px solid #fff;
  color: #fff;
  font: 500 16px var(--font-text);
  min-height: 48px;
  padding: 0 20px;
  cursor: pointer;
}

@media (max-width: 1023px) {
  .landing-header nav {
    display: none;
  }

  .landing-header__toggle {
    display: block;
  }

  .landing-header.is-open {
    flex-wrap: wrap;
  }

  .landing-header.is-open nav {
    display: flex;
    flex-direction: column;
    gap: 0;
    order: 9;
    width: 100%;
    border-top: 1px solid #9a9cff;
  }

  .landing-header.is-open nav a {
    padding: 16px 0;
    border-bottom: 1px solid #9a9cff;
    font-size: 20px;
  }
}

@media (max-width: 699px) {
  .landing-header.wrap {
    gap: 12px;
    padding-block: 10px;
  }

  .landing-header__toggle {
    min-height: 44px;
  }
}
</style>
