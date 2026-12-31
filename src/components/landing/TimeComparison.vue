<script setup lang="ts">
defineProps<{
  manual: number
  automated: number
  /** Minutes that fill the whole bar. */
  longest: number
}>()
</script>

<template>
  <div
    class="comparison"
    aria-hidden="true"
    data-keep-clear
  >
    <p class="comparison__title">
      Tempo da equipe em 4 cobranças
    </p>
    <p class="comparison__manual">
      <span>À mão</span>
      <i><u :style="{ '--share': manual / longest }" /></i>
      <b>{{ Math.round(manual) }} min</b>
    </p>
    <p class="comparison__automated">
      <span>Automatizado</span>
      <i><u :style="{ '--share': automated / longest }" /></i>
      <b>{{ Math.round(automated) }} min</b>
    </p>
  </div>
</template>

<style scoped>
.comparison {
  display: grid;
  gap: 8px;
}

.comparison__title {
  font: 600 18px/1.3 var(--font-display);
}

.comparison .comparison__manual,
.comparison .comparison__automated {
  display: grid;
  grid-template-columns: 112px 1fr 84px;
  gap: 12px;
  align-items: center;
  font-size: 18px;
  line-height: 1.2;
}

.comparison i {
  display: block;
  height: 20px;
  background: #6466ff;
}

.comparison u {
  display: block;
  height: 100%;
  background: #fff;
  transform-origin: 0 0;
  transform: scaleX(var(--share, 1));
}

.comparison .comparison__automated u {
  background: var(--mint);
  --share: 0.25;
}

.comparison b {
  font: 600 24px/1 var(--font-display);
  text-align: right;
  white-space: nowrap;
  font-variant-numeric: tabular-nums;
}

@media (min-width: 700px) and (max-width: 1023px) {
  .comparison .comparison__manual,
  .comparison .comparison__automated {
    grid-template-columns: 104px 1fr 84px;
    gap: 8px;
    font-size: 17px;
  }
}

@media (max-width: 699px) {
  .comparison .comparison__manual,
  .comparison .comparison__automated {
    grid-template-columns: 104px 1fr 80px;
    gap: 8px;
    font-size: 17px;
  }
}
</style>
