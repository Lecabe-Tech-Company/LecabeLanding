<script setup lang="ts">
import type { SplitExample } from '@/types/guide'

defineProps<{ examples: SplitExample[] }>()
</script>

<template>
  <ul
    class="guide-examples"
    :style="{ '--count': examples.length }"
  >
    <li
      v-for="example in examples"
      :key="example.name"
      class="drawn-line"
    >
      <h3>{{ example.name }}</h3>
      <p class="guide-examples__part guide-examples__part--automatic">
        <strong>Automático:</strong> {{ example.automatic }}
      </p>
      <p class="guide-examples__part guide-examples__part--team">
        <strong>Com a equipe:</strong> {{ example.team }}
      </p>
      <RouterLink
        v-if="example.link"
        class="guide-examples__link"
        :to="example.link.to"
      >
        {{ example.link.label }}
      </RouterLink>
    </li>
  </ul>
</template>

<style scoped>
.guide-examples {
  display: grid;
  grid-template-columns: repeat(var(--count), 1fr);
  gap: 24px clamp(24px, 4vw, 56px);
}

.guide-examples li {
  --line-thickness: 4px;
  --line-color: var(--indigo);
  padding-top: 24px;
}

.guide-examples h3 {
  font-size: 24px;
}

.guide-examples__part {
  position: relative;
  margin-top: 12px;
  padding-left: 26px;
  color: var(--muted);
}

.guide-examples__part strong {
  font-weight: 600;
  color: var(--night);
}

/* The pieces of the Lecabe symbol: the slanted block for rules, the circle for people. */
.guide-examples__part::before {
  content: '';
  position: absolute;
  left: 0;
  top: 0.45em;
  width: 14px;
  height: 14px;
}

.guide-examples__part--automatic::before {
  background: var(--indigo);
  clip-path: polygon(0 0, 100% 0, 100% 100%, 3px 100%);
}

.guide-examples__part--team::before {
  background: var(--navy);
  border-radius: 50%;
}

.guide-examples__link {
  display: inline-block;
  margin-top: 8px;
  padding-block: 10px;
  color: var(--indigo-dark);
  font-weight: 600;
  text-underline-offset: 4px;
}

@media (max-width: 699px) {
  .guide-examples {
    grid-template-columns: 1fr;
    gap: 14px;
  }

  .guide-examples li {
    --line-thickness: 2px;
    padding-top: 12px;
  }

  .guide-examples h3 {
    font-size: 19px;
  }

  .guide-examples__part {
    margin-top: 4px;
    padding-left: 22px;
    font-size: 16px;
    line-height: 1.4;
  }

  .guide-examples__part::before {
    top: 0.3em;
    width: 12px;
    height: 12px;
  }

  .guide-examples__link {
    margin-top: 0;
  }
}
</style>
