<script setup lang="ts">
import { ref } from 'vue'
import { useSnapList } from '@/composables/landing/useSnapList'
import { caseStudies } from '@/data/landing/cases'
import { sectionIds } from '@/data/landing/navigation'
import StepControls from './StepControls.vue'

const list = ref<HTMLElement | null>(null)
const { current, isScrollable, goTo } = useSnapList(list)
</script>

<template>
  <section
    :id="sectionIds.cases"
    class="cases-section"
  >
    <div class="wrap">
      <div class="cases-section__header">
        <h2>Quem fundou a Lecabe já fez isso em empresas como a AB InBev</h2>
        <p class="lead">
          Estes projetos são de Patrick Grilanda, fundador da Lecabe.
          <span class="desktop-only">Os três primeiros são pela NTT Data, uma consultoria de tecnologia. </span>Na Lecabe, um time de engenheiros trabalha com ele.
        </p>
      </div>
      <ul
        ref="list"
        class="cases snap-list"
        :tabindex="isScrollable ? 0 : undefined"
      >
        <li
          v-for="study in caseStudies"
          :key="`${study.client} ${study.role}`"
          class="drawn-line"
        >
          <div>
            <h3>{{ study.client }}</h3>
            <p>{{ study.role }}</p>
          </div>
          <p class="cases__work">
            {{ study.work }}
          </p>
          <p
            class="cases__result"
            :class="{ 'cases__result--text': study.result.isText }"
          >
            <strong>{{ study.result.headline }}</strong> {{ study.result.detail }}
          </p>
        </li>
      </ul>
      <StepControls
        :current="current"
        :count="caseStudies.length"
        previous-label="Case anterior"
        next-label="Próximo case"
        @go="goTo"
      >
        <template #after>
          <RouterLink
            class="cases-section__all"
            to="/projetos"
            aria-label="Ver todos os projetos"
          >
            Ver todos
          </RouterLink>
        </template>
      </StepControls>
      <RouterLink
        class="more-link"
        to="/projetos"
      >
        Ver todos os projetos
      </RouterLink>
    </div>
  </section>
</template>

<style scoped>
.cases-section .cases-section__header {
  display: grid;
  grid-template-columns: 1.35fr 1fr;
  gap: 20px 64px;
  align-items: start;
}

.cases-section .lead {
  margin: 8px 0 0;
}

.cases {
  margin-top: 44px;
  border-bottom: 1px solid var(--line);
}

.cases li {
  display: grid;
  grid-template-columns: 1fr 1.35fr 0.85fr;
  gap: 8px 44px;
  align-items: start;
  padding: 28px 0;
}

.cases h3 {
  font-size: clamp(24px, 2.3vw, 32px);
  line-height: 1.1;
}

.cases h3 + p {
  color: var(--text-muted);
  margin-top: 6px;
  font-size: 16px;
}

.cases .cases__work {
  font-size: 20px;
  line-height: 1.5;
}

.cases__result {
  font-size: 16px;
  line-height: 1.45;
  color: var(--text-muted);
}

.cases__result strong {
  display: block;
  font: 600 32px/1.1 var(--font-display);
  letter-spacing: -0.01em;
  color: var(--indigo);
  margin-bottom: 4px;
}

.cases__result.cases__result--text strong {
  font-size: 24px;
  line-height: 1.2;
}

@media (max-width: 1023px) {
  .cases-section .cases-section__header {
    grid-template-columns: 1fr;
  }

  .cases {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 12px;
    border: 0;
    margin-top: 32px;
  }

  .cases li {
    display: flex;
    flex-direction: column;
    gap: 12px;
    padding: 28px 24px 24px;
    background: var(--ice);
    --line-thickness: 4px;
    --line-color: var(--indigo-light);
  }

  .cases .cases__work {
    font-size: 18px;
  }

  .cases .cases__result {
    margin-top: auto;
    padding-top: 8px;
  }
}

@media (max-width: 699px) {
  .cases-section .lead {
    font-size: 16px;
    margin: 0;
  }

  .cases-section .cases-section__header {
    gap: 10px;
  }

  .cases {
    grid-template-columns: 1fr;
    margin-top: 14px;
  }

  .cases li {
    padding: 20px 18px 16px;
    background: var(--ice);
    --line-thickness: 4px;
    --line-color: var(--indigo-light);
    gap: 10px;
  }

  .cases h3 {
    font-size: 22px;
  }

  .cases h3 + p {
    margin-top: 4px;
    line-height: 1.35;
  }

  .cases .cases__work {
    font-size: 17px;
    line-height: 1.4;
  }

  .cases__result strong,
  .cases__result.cases__result--text strong {
    font-size: 24px;
  }

  .js .cases-section .more-link {
    display: none;
  }
}

.cases-section__all {
  padding: 10px 0 10px 8px;
  color: var(--indigo-dark);
  font-weight: 600;
  text-underline-offset: 5px;
}
</style>
