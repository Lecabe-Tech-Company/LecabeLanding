<script setup lang="ts">
import { ref } from 'vue'
import { useProcessPlayback } from '@/composables/landing/useProcessPlayback'
import { useStepper } from '@/composables/landing/useStepper'
import type { GlyphName } from '@/data/landing/glyphs'
import type { ProcessStep } from '@/data/landing/processes'
import PlaybackIcon from './PlaybackIcon.vue'
import ProcessPath from './ProcessPath.vue'
import StepControls from './StepControls.vue'

const props = withDefaults(
  defineProps<{
    steps: ProcessStep[]
    /** The item that travels along the path. */
    item: GlyphName
    /** Whether the path is on display; a hidden one does not play. */
    isActive?: boolean
  }>(),
  { isActive: true }
)

const root = ref<HTMLElement | null>(null)
const { current, isPhone, goTo } = useStepper(props.steps.length, {
  area: root,
  onTakeOver: () => stop()
})
const { isPlaying, motionAllowed, rewind, stop, toggle, skipTo } = useProcessPlayback(root, {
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
    ref="root"
    class="walkthrough"
  >
    <ProcessPath
      :steps="steps"
      :item="item"
      :current="current"
      :is-playing="isPlaying"
      @select="selectStep"
    />
    <StepControls
      :current="current"
      :count="steps.length"
      previous-label="Etapa anterior"
      next-label="Próxima etapa"
      :is-auto-playing="isPlaying"
      @go="goTo"
    >
      <template #playback>
        <button
          v-if="motionAllowed"
          type="button"
          class="walkthrough__playback"
          :aria-label="isPlaying ? 'Parar animação' : 'Ver o caminho de novo'"
          @click="toggle"
        >
          <PlaybackIcon :is-paused="!isPlaying" />
        </button>
      </template>
    </StepControls>
    <p class="walkthrough__verdict">
      <slot />
    </p>
  </div>
</template>

<style scoped>
.walkthrough__verdict {
  margin-top: 24px;
  font-size: 20px;
  padding-top: 20px;
  border-top: 1px solid var(--line);
}

:slotted(strong) {
  font-family: var(--font-display);
  color: var(--indigo-dark);
}

@media (max-width: 699px) {
  .walkthrough {
    touch-action: pan-y;
  }

  .walkthrough__verdict {
    margin-top: 12px;
    padding-top: 12px;
    font-size: 17px;
  }
}

.walkthrough__playback {
  order: -1;
}

.walkthrough__playback svg {
  width: 16px;
  fill: currentColor;
  stroke: none;
}
</style>
