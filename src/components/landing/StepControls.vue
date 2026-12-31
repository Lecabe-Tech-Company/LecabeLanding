<script setup lang="ts">
import { computed, ref } from 'vue'

const props = defineProps<{
  current: number
  count: number
  previousLabel: string
  nextLabel: string
  /** Silences the position for screen readers while an animation moves it. */
  isAutoPlaying?: boolean
}>()

const emit = defineEmits<{ go: [index: number] }>()

const hasInteracted = ref(false)
const isFirst = computed(() => props.current === 0)
const isLast = computed(() => props.current === props.count - 1)

const move = (offset: number): void => {
  hasInteracted.value = true
  emit('go', props.current + offset)
}
</script>

<template>
  <div
    class="step-controls"
    :style="{ '--count': count, '--index': current }"
  >
    <button
      type="button"
      :aria-label="previousLabel"
      :aria-disabled="isFirst"
      @click="!isFirst && move(-1)"
    >
      <svg
        viewBox="0 0 20 20"
        aria-hidden="true"
      >
        <path d="M12.5 3L5.5 10L12.5 17" />
      </svg>
    </button>
    <slot name="playback" />
    <p>
      <span :aria-live="hasInteracted && !isAutoPlaying ? 'polite' : undefined">
        {{ current + 1 }} de {{ count }}
      </span>
      <i aria-hidden="true"><b /></i>
    </p>
    <button
      type="button"
      :aria-label="nextLabel"
      :aria-disabled="isLast"
      @click="!isLast && move(1)"
    >
      <svg
        viewBox="0 0 20 20"
        aria-hidden="true"
      >
        <path d="M7.5 3L14.5 10L7.5 17" />
      </svg>
    </button>
    <slot name="after" />
  </div>
</template>

<style scoped>
@media (max-width: 699px) {
  .step-controls {
    display: flex;
    align-items: center;
    gap: 8px;
    margin-top: 12px;
  }

  .step-controls button,
  :slotted(button) {
    flex: none;
    width: 48px;
    height: 44px;
    border: 1.5px solid var(--control);
    border-radius: 8px;
    background: #fff;
    color: var(--indigo-dark);
    display: grid;
    place-items: center;
    cursor: pointer;
    padding: 0;
  }

  .step-controls svg {
    width: 20px;
    fill: none;
    stroke: currentColor;
    stroke-width: 2.6;
  }

  .step-controls [aria-disabled='true'] {
    opacity: 0.4;
    cursor: default;
  }

  .step-controls p {
    flex: 1;
    display: flex;
    align-items: center;
    gap: 12px;
    font-weight: 500;
    font-size: 16px;
    white-space: nowrap;
    font-variant-numeric: tabular-nums;
  }

  .step-controls i {
    flex: 1;
    height: 4px;
    background: #d9dcf0;
  }

  .step-controls i b {
    display: block;
    height: 100%;
    width: calc(100% / var(--count));
    background: var(--indigo);
    translate: calc(var(--index, 0) * 100%) 0;
    transition: translate 0.2s var(--ease-out);
  }
}

@media (min-width: 700px) {
  .step-controls {
    display: none;
  }
}

html:not(.js) .step-controls {
  display: none;
}
</style>
