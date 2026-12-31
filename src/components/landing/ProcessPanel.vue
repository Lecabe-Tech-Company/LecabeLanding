<script setup lang="ts">
import { ref } from 'vue'
import { useProcessPlayback } from '@/composables/landing/useProcessPlayback'
import { useStepper } from '@/composables/landing/useStepper'
import type { ProcessExample } from '@/data/landing/processes'
import PlaybackIcon from './PlaybackIcon.vue'
import ProcessPath from './ProcessPath.vue'
import StepControls from './StepControls.vue'

const props = defineProps<{ process: ProcessExample; isActive: boolean }>()

const panel = ref<HTMLElement | null>(null)
const { current, isPhone, goTo } = useStepper(props.process.steps.length, {
  area: panel,
  onTakeOver: () => stop()
})
const { isPlaying, motionAllowed, rewind, stop, toggle, skipTo } = useProcessPlayback(panel, {
  isActive: () => props.isActive,
  onStep: index => {
    current.value = index
  }
})

const selectStep = (index: number): void => {
  if (isPhone.value) goTo(index)
  else skipTo(index)
}

defineExpose({ isPlaying, motionAllowed, rewind, toggle })
</script>

<template>
  <div
    :id="`painel-${process.id}`"
    ref="panel"
    role="tabpanel"
    :aria-labelledby="`aba-${process.id}`"
    :data-inactive="isActive ? undefined : ''"
  >
    <p class="process-panel__today">
      <span>Como costuma ser hoje:</span> {{ process.today }}
    </p>
    <ProcessPath
      :steps="process.steps"
      :item="process.icon"
      :current="current"
      :is-playing="isPlaying"
      @select="selectStep"
    />
    <StepControls
      :current="current"
      :count="process.steps.length"
      previous-label="Etapa anterior"
      next-label="Próxima etapa"
      :is-auto-playing="isPlaying"
      @go="goTo"
    >
      <template #playback>
        <button
          v-if="motionAllowed"
          type="button"
          class="process-panel__playback"
          :aria-label="isPlaying ? 'Parar animação' : 'Ver o caminho de novo'"
          @click="toggle"
        >
          <PlaybackIcon :is-paused="!isPlaying" />
        </button>
      </template>
    </StepControls>
    <p class="process-panel__verdict">
      <strong>{{ process.verdict.headline }}</strong> {{ process.verdict.reason }}
    </p>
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

.process-panel__today span {
  font-weight: 600;
  color: var(--night);
}

.process-panel__verdict {
  margin-top: 24px;
  font-size: 20px;
  padding-top: 20px;
  border-top: 1px solid var(--line);
}

.process-panel__verdict strong {
  font-family: var(--font-display);
  color: var(--indigo-dark);
}

@media (max-width: 699px) {
  [role='tabpanel'] {
    padding-top: 12px;
    touch-action: pan-y;
  }

  .process-panel__today {
    font-size: 16px;
  }

  .process-panel__verdict {
    margin-top: 12px;
    padding-top: 12px;
    font-size: 17px;
  }
}

.process-panel__playback {
  order: -1;
}

.process-panel__playback svg {
  width: 16px;
  fill: currentColor;
  stroke: none;
}
</style>
