<script setup lang="ts">
import { computed, ref } from 'vue'
import type { ProcessExample } from '@/data/landing/processes'
import ProcessWalkthrough from './ProcessWalkthrough.vue'

defineProps<{ process: ProcessExample; isActive: boolean }>()

const walkthrough = ref<InstanceType<typeof ProcessWalkthrough> | null>(null)

defineExpose({
  isPlaying: computed(() => walkthrough.value?.isPlaying ?? false),
  motionAllowed: computed(() => walkthrough.value?.motionAllowed ?? false),
  rewind: () => walkthrough.value?.rewind(),
  toggle: () => walkthrough.value?.toggle()
})
</script>

<template>
  <div
    :id="`painel-${process.id}`"
    role="tabpanel"
    :aria-labelledby="`aba-${process.id}`"
    :data-inactive="isActive ? undefined : ''"
  >
    <p class="process-panel__today">
      <span>Como costuma ser hoje:</span> {{ process.today }}
    </p>
    <ProcessWalkthrough
      ref="walkthrough"
      :steps="process.steps"
      :item="process.icon"
      :is-active="isActive"
    >
      <strong>{{ process.verdict.headline }}</strong> {{ process.verdict.reason }}
      <RouterLink
        v-if="process.link"
        class="process-panel__link"
        :to="process.link.to"
      >
        {{ process.link.label }}
      </RouterLink>
    </ProcessWalkthrough>
  </div>
</template>

<style scoped>
.js [data-inactive] {
  display: none;
}

[role='tabpanel'] {
  padding-top: 20px;
}

.process-panel__today {
  color: var(--text-muted);
}

.process-panel__link {
  color: var(--indigo-dark);
  font-weight: 600;
  text-underline-offset: 4px;
}

.process-panel__today span {
  font-weight: 600;
  color: var(--night);
}

@media (max-width: 699px) {
  [role='tabpanel'] {
    padding-top: 12px;
  }

  .process-panel__today {
    font-size: 16px;
  }
}
</style>
