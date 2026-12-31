<script setup lang="ts">
import { ref } from 'vue'
import { useStepper } from '@/composables/landing/useStepper'
import type { TitledText } from '@/types/content'
import StepControls from './StepControls.vue'

const props = defineProps<{ stages: TitledText[] }>()

const list = ref<HTMLElement | null>(null)
const { current, isPhone, goTo } = useStepper(props.stages.length, { area: list })
</script>

<template>
  <div>
    <ol
      ref="list"
      class="stages"
      :style="{ '--gaps': stages.length - 1 }"
    >
      <li
        v-for="(stage, index) in stages"
        :key="stage.title"
        :class="{ 'is-current': index === current, 'is-done': index < current }"
        :style="{ '--column': index + 1 }"
        @click="isPhone && goTo(index)"
      >
        <h3>{{ stage.title }}</h3>
        <p>{{ stage.text }}</p>
      </li>
    </ol>
    <StepControls
      :current="current"
      :count="stages.length"
      previous-label="Passo anterior"
      next-label="Próximo passo"
      @go="goTo"
    />
  </div>
</template>

<style scoped>
.stages {
  counter-reset: n;
}

.stages li {
  counter-increment: n;
  display: grid;
  grid-template-columns: 62px 1fr;
  padding-bottom: 36px;
  position: relative;
}

.stages li::before {
  content: counter(n);
  grid-row: 1/3;
  font: 600 48px/0.8 var(--font-display);
  color: var(--step-color, var(--indigo));
}

.stages p {
  margin-top: 8px;
  max-width: 46ch;
}

.stages li:not(:last-child)::after {
  content: '';
  position: absolute;
  left: 14px;
  top: 52px;
  bottom: 12px;
  width: 3px;
  background: var(--indigo);
  transform: scaleY(var(--line-scale, 1));
  transform-origin: 0 0;
}

@media (min-width: 700px) and (max-width: 1023px) {
  .stages li {
    grid-template-columns: 50px 1fr;
    padding-bottom: 28px;
  }
}

@media (max-width: 699px) {
  .stages {
    display: grid;
    gap: 20px;
  }

  .stages li {
    grid-template-columns: 46px 1fr;
    padding: 0;
  }

  .stages li::before {
    font-size: 40px;
  }

  .stages li:not(:last-child)::after {
    display: none;
  }

  .js .stages {
    grid-template-columns: repeat(var(--gaps), 1fr) 48px;
    gap: 0;
    touch-action: pan-y;
  }

  .js .stages li {
    display: contents;
    counter-increment: none;
  }

  .js .stages li::before {
    grid-row: 1;
    width: 48px;
    height: 48px;
    display: grid;
    place-items: center;
    font-size: 24px;
    line-height: 1;
    counter-increment: n;
    background: #dfe2fb;
    color: var(--indigo-dark);
    cursor: pointer;
    clip-path: polygon(0 0, 100% 0, 100% 100%, 7px 100%);
  }

  .js .stages li:is(.is-current, .is-done)::before {
    background: var(--indigo);
    color: #fff;
  }

  .js .stages li.is-current::before {
    background: var(--navy);
  }

  .js .stages li:not(:last-child)::after {
    display: block;
    position: static;
    grid-row: 1;
    width: calc(100% - 48px);
    height: 3px;
    margin: 22px 0 0 48px;
    background: #cfd3f3;
    transform: none;
  }

  .js .stages li.is-done:not(:last-child)::after {
    background: var(--indigo);
  }

  .js .stages li::before,
  .js .stages li:not(:last-child)::after {
    grid-column: var(--column);
  }

  .js .stages :is(h3, p) {
    grid-column: 1/-1;
    opacity: 0;
    transition: opacity 0.22s;
  }

  .js .stages .is-current :is(h3, p) {
    opacity: 1;
  }

  .js .stages h3 {
    grid-row: 2;
    margin-top: 16px;
    align-self: end;
    font-size: 22px;
  }

  .js .stages p {
    grid-row: 3;
  }
}
</style>
