<script setup lang="ts">
import { computed } from 'vue'
import NumberedStages from '@/components/landing/NumberedStages.vue'
import ProcessWalkthrough from '@/components/landing/ProcessWalkthrough.vue'
import type { GuideSection } from '@/types/guide'
import GuideCards from './GuideCards.vue'
import GuideExamples from './GuideExamples.vue'
import GuideList from './GuideList.vue'

const props = defineProps<{ section: GuideSection }>()

/** These need the whole width; the rest sits beside the title. */
const isWide = computed(() => ['cards', 'examples', 'process'].includes(props.section.kind))
</script>

<template>
  <section
    :id="section.id"
    class="guide-section"
    :class="[`guide-section--${section.tone}`, { 'guide-section--wide': isWide }]"
  >
    <div class="wrap">
      <h2>{{ section.title }}</h2>
      <div class="guide-section__body">
        <p
          v-if="section.lead"
          class="guide-section__lead"
        >
          {{ section.lead }}
        </p>
        <ProcessWalkthrough
          v-if="section.kind === 'process'"
          :steps="section.steps"
          :item="section.item"
        >
          {{ section.closing }}
        </ProcessWalkthrough>
        <template v-else>
          <template v-if="section.kind === 'text'">
            <p
              v-for="paragraph in section.paragraphs"
              :key="paragraph"
              class="guide-section__paragraph"
            >
              {{ paragraph }}
            </p>
          </template>
          <GuideList
            v-else-if="section.kind === 'list'"
            :items="section.items"
          />
          <GuideCards
            v-else-if="section.kind === 'cards'"
            :cards="section.cards"
            :is-numbered="section.isNumbered"
          />
          <GuideExamples
            v-else-if="section.kind === 'examples'"
            :examples="section.examples"
          />
          <NumberedStages
            v-else-if="section.kind === 'stages'"
            :stages="section.stages"
          />
          <p
            v-if="section.closing"
            class="guide-section__closing"
          >
            {{ section.closing }}
          </p>
        </template>
        <RouterLink
          v-for="link in section.links"
          :key="link.to"
          class="more-link"
          :to="link.to"
        >
          {{ link.label }}
        </RouterLink>
      </div>
    </div>
  </section>
</template>

<style scoped>
.guide-section {
  --muted: var(--text-muted);
  background: #fff;
}

.guide-section--ice {
  background: var(--ice);
}

.guide-section--night {
  --line: #4a4d68;
  --muted: #d6daea;
  --number: var(--indigo-light);
  background: var(--night);
  color: #fff;
}

.guide-section .wrap {
  display: grid;
  grid-template-columns: 1fr 1.3fr;
  gap: 24px clamp(40px, 6vw, 96px);
  align-items: start;
}

.guide-section--wide .wrap {
  grid-template-columns: 1fr;
  row-gap: 36px;
}

/* Two sections in a row on the same background have no divider between them. */
.guide-section + .guide-section .wrap {
  border-top: 1px solid var(--line);
}

.guide-section__lead {
  font-size: 20px;
  max-width: 62ch;
}

.guide-section--wide .guide-section__lead {
  margin-bottom: 28px;
}

.guide-section__paragraph {
  font-size: 20px;
  max-width: 62ch;
}

.guide-section__paragraph + .guide-section__paragraph {
  margin-top: 20px;
}

.guide-section__closing {
  margin-top: 28px;
  font-size: 20px;
  font-weight: 500;
  max-width: 62ch;
}

.guide-section .more-link {
  display: block;
  width: fit-content;
}

.guide-section .more-link + .more-link {
  margin-top: 0;
}

/* Leaves room for the item that lands on the first step. */
.guide-section :deep(.path) {
  margin-top: 32px;
}

@media (max-width: 699px) {
  .guide-section .wrap,
  .guide-section--wide .wrap {
    grid-template-columns: 1fr;
    gap: 14px;
  }

  .guide-section__lead,
  .guide-section__paragraph {
    font-size: 17px;
  }

  .guide-section__paragraph + .guide-section__paragraph {
    margin-top: 12px;
  }

  .guide-section--wide .guide-section__lead {
    margin-bottom: 14px;
  }

  .guide-section__closing {
    margin-top: 14px;
    font-size: 17px;
  }

  .guide-section .more-link {
    margin-top: 6px;
  }

  .guide-section :deep(.path) {
    margin-top: 4px;
  }
}
</style>
