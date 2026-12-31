<script setup lang="ts">
import { computed } from 'vue'
import { dividers, type DividerName } from '@/data/landing/dividers'
import { CANVAS_HEIGHT, CANVAS_WIDTH } from '@/utils/dividerGeometry'

const props = defineProps<{ name: DividerName }>()

const divider = computed(() => dividers[props.name])

const canvas = computed(() =>
  divider.value.fit === 'stretch'
    ? {
        class: 'divider__arc',
        viewBox: `0 0 100 ${CANVAS_HEIGHT}`,
        preserveAspectRatio: 'none'
      }
    : {
        viewBox: `0 0 ${CANVAS_WIDTH} ${CANVAS_HEIGHT}`,
        width: CANVAS_WIDTH,
        height: CANVAS_HEIGHT
      }
)
</script>

<template>
  <div
    class="divider"
    :style="{ '--from': divider.from, '--to': divider.to }"
    aria-hidden="true"
  >
    <svg v-bind="canvas">
      <path
        v-for="(shape, index) in divider.shapes"
        :key="index"
        :d="shape.path"
        :fill="shape.color"
        :data-depth="shape.depth"
      />
    </svg>
  </div>
</template>

<style scoped>
.divider {
  position: relative;
  height: 120px;
  margin-block: -1px -3px;
  overflow: clip;
  background: linear-gradient(var(--from) calc(100% - 3px), var(--to) calc(100% - 3px));
  pointer-events: none;
}

.divider svg {
  position: absolute;
  left: 50%;
  top: 0;
  translate: -50% 0;
  max-width: none;
  display: block;
}

.divider .divider__arc {
  width: 100%;
  height: 100%;
}

@media (max-width: 699px) {
  .divider {
    height: 44px;
  }

  .divider svg:not(.divider__arc) {
    scale: 0.38;
    transform-origin: 50% 0;
  }
}
</style>
