<script setup lang="ts">
import LandingHeader from '@/components/landing/LandingHeader.vue'
import SectionDivider from '@/components/landing/SectionDivider.vue'
import { sectionIds } from '@/data/landing/navigation'
import type { TextPage } from '@/types/textPage'
import TextBlocks from './TextBlocks.vue'

defineProps<{ page: TextPage }>()
</script>

<template>
  <div>
    <div class="hero-band">
      <LandingHeader />
    </div>
    <main :id="sectionIds.content">
      <div class="hero-band">
        <div class="wrap text-page__intro">
          <h1>{{ page.heading }}</h1>
          <p>{{ page.intro }}</p>
        </div>
      </div>
      <SectionDivider name="indigoToWhite" />
      <div
        class="wrap text-page__body"
        data-contact-place="texto"
      >
        <section
          v-for="section in page.sections"
          :id="section.id"
          :key="section.id"
          class="text-page__section"
        >
          <h2>{{ section.title }}</h2>
          <TextBlocks :blocks="section.blocks" />
        </section>
      </div>
      <SectionDivider name="whiteToFooter" />
    </main>
  </div>
</template>

<style scoped>
.text-page__intro {
  display: grid;
  grid-template-columns: 1fr 1.3fr;
  gap: 20px clamp(40px, 6vw, 96px);
  align-items: end;
  padding-block: clamp(28px, 4vw, 60px) clamp(36px, 5vw, 76px);
}

.text-page__intro p {
  font-size: 20px;
  max-width: 62ch;
}

.text-page__body {
  padding-block: clamp(12px, 2vw, 28px) clamp(28px, 4vw, 56px);
}

.text-page__section {
  display: grid;
  grid-template-columns: 1fr 1.3fr;
  gap: 20px clamp(40px, 6vw, 96px);
  align-items: start;
  padding-block: clamp(28px, 3vw, 40px);
}

.text-page__section + .text-page__section {
  border-top: 1px solid var(--line);
}

.text-page__section h2 {
  font-size: clamp(26px, 2.4vw, 32px);
  line-height: 1.12;
}

@media (max-width: 699px) {
  .text-page__intro,
  .text-page__section {
    grid-template-columns: 1fr;
    gap: 12px;
  }

  .text-page__intro {
    padding-block: 12px 24px;
  }

  .text-page__intro p {
    font-size: 17px;
  }

  .text-page__section {
    padding-block: 20px;
  }
}
</style>
