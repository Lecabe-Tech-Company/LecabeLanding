<script setup lang="ts">
defineProps<{ items: string[] }>()
</script>

<template>
  <ul class="guide-list">
    <li
      v-for="item in items"
      :key="item"
      class="drawn-line"
    >
      {{ item }}
    </li>
  </ul>
</template>

<style scoped>
.guide-list li {
  padding: 18px 0 18px 32px;
  font-size: 20px;
  line-height: 1.4;
}

.guide-list li:first-child {
  padding-top: 0;
}

.guide-list li:first-child::before {
  display: none;
}

/* The slanted block of the Lecabe symbol. */
.guide-list li::after {
  content: '';
  position: absolute;
  left: 0;
  top: 25px;
  width: 14px;
  height: 14px;
  background: var(--indigo);
  clip-path: polygon(0 0, 100% 0, 100% 100%, 3px 100%);
}

.guide-list li:first-child::after {
  top: 7px;
}

@media (max-width: 699px) {
  .guide-list li {
    padding: 11px 0 11px 26px;
    font-size: 17px;
  }

  .guide-list li::after {
    top: 16px;
  }

  .guide-list li:first-child::after {
    top: 5px;
  }
}
</style>
