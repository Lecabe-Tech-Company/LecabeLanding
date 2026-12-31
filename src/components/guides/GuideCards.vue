<script setup lang="ts">
import type { TitledText } from '@/types/content'

defineProps<{ cards: TitledText[]; isNumbered?: boolean }>()
</script>

<template>
  <component
    :is="isNumbered ? 'ol' : 'ul'"
    class="guide-cards"
    :class="{ 'guide-cards--numbered': isNumbered }"
    :style="{ '--count': cards.length }"
  >
    <li
      v-for="card in cards"
      :key="card.title"
      class="drawn-line"
    >
      <h3>{{ card.title }}</h3>
      <p>{{ card.text }}</p>
    </li>
  </component>
</template>

<style scoped>
.guide-cards {
  display: grid;
  grid-template-columns: repeat(var(--count), 1fr);
  gap: 24px clamp(24px, 4vw, 56px);
  counter-reset: card;
}

.guide-cards li {
  --line-color: var(--number, var(--indigo));
  --line-thickness: 4px;
  counter-increment: card;
  padding-top: 24px;
}

.guide-cards h3 {
  font-size: 24px;
}

.guide-cards--numbered h3::before {
  content: counter(card) '. ';
  color: var(--indigo);
}

.guide-cards p {
  margin-top: 10px;
  color: var(--muted);
}

/* Four side by side only fit on a computer. */
@media (min-width: 700px) and (max-width: 1023px) {
  .guide-cards:has(> :nth-child(4)) {
    grid-template-columns: 1fr 1fr;
  }
}

@media (max-width: 699px) {
  .guide-cards {
    grid-template-columns: 1fr;
    gap: 14px;
  }

  .guide-cards li {
    --line-thickness: 2px;
    padding-top: 12px;
  }

  .guide-cards h3 {
    font-size: 19px;
  }

  .guide-cards p {
    margin-top: 4px;
    font-size: 16px;
    line-height: 1.4;
  }
}
</style>
