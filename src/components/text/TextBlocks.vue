<script setup lang="ts">
import type { TextBlock } from '@/types/textPage'
import LinkedText from './LinkedText'

defineProps<{ blocks: TextBlock[] }>()
</script>

<template>
  <div class="text-blocks">
    <template
      v-for="(block, index) in blocks"
      :key="index"
    >
      <ul v-if="Array.isArray(block)">
        <li
          v-for="item in block"
          :key="item.text"
        >
          <strong v-if="item.lead">{{ item.lead }}&nbsp;</strong>
          <LinkedText :text="item.text" />
        </li>
      </ul>
      <p v-else>
        <strong v-if="block.lead">{{ block.lead }}&nbsp;</strong>
        <LinkedText :text="block.text" />
      </p>
    </template>
  </div>
</template>

<style scoped>
.text-blocks {
  display: grid;
  gap: 16px;
  max-width: 68ch;
}

.text-blocks li {
  position: relative;
  padding: 5px 0 5px 28px;
}

/* The slanted block of the Lecabe symbol. */
.text-blocks li::before {
  content: '';
  position: absolute;
  left: 0;
  top: 13px;
  width: 11px;
  height: 11px;
  background: var(--indigo);
  clip-path: polygon(0 0, 100% 0, 100% 100%, 3px 100%);
}

.text-blocks :deep(a) {
  color: var(--indigo-dark);
  font-weight: 500;
  text-underline-offset: 4px;
  overflow-wrap: anywhere;
}
</style>
