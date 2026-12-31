<script setup lang="ts">
import { HOURS_PER_MONTH, HOURS_PER_WORKDAY } from '@/utils/hoursCalculator'

defineProps<{ filledHours: number }>()

const CELL = 14

/** One square per working hour: each column is a day, each row an hour. */
const cells = Array.from({ length: HOURS_PER_MONTH }, (_, hour) => ({
  x: Math.floor(hour / HOURS_PER_WORKDAY) * CELL,
  y: (hour % HOURS_PER_WORKDAY) * CELL
}))
</script>

<template>
  <svg
    class="month-grid"
    viewBox="0 0 306 110"
    aria-hidden="true"
    data-keep-clear
  >
    <rect
      v-for="(cell, hour) in cells"
      :key="hour"
      :class="{ 'is-filled': hour < filledHours }"
      :x="cell.x"
      :y="cell.y"
      width="12"
      height="12"
    />
  </svg>
</template>

<style scoped>
.month-grid {
  width: 100%;
  max-width: 460px;
  margin: 28px 0 12px;
  display: block;
}

.month-grid rect {
  fill: #5a5dd6;
}

.month-grid .is-filled {
  fill: var(--mint);
}

@media (max-width: 699px) {
  .month-grid {
    margin: 16px 0 8px;
  }
}
</style>
