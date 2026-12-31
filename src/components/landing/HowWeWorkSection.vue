<script setup lang="ts">
import { workStages } from '@/data/landing/howWeWork'
import { sectionIds } from '@/data/landing/navigation'
import NumberedStages from './NumberedStages.vue'
import ProcessMap from './ProcessMap.vue'
</script>

<template>
  <section
    :id="sectionIds.howWeWork"
    class="how-we-work"
  >
    <div class="wrap">
      <h2>Como trabalhamos</h2>
      <div class="two-columns">
        <NumberedStages :stages="workStages" />
        <ProcessMap />
      </div>
    </div>
  </section>
</template>

<style scoped>
.how-we-work .two-columns {
  margin-top: 44px;
  align-items: start;
}

@media (max-width: 699px) {
  .how-we-work .two-columns {
    gap: 0;
    margin-top: 20px;
  }
}
</style>
