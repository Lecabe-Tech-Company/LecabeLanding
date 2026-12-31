<script setup lang="ts">
import type { GlyphName } from '@/data/landing/glyphs'
import { actorLabels, type ProcessStep, type StepActor } from '@/data/landing/processes'
import LineGlyph from './LineGlyph.vue'
import NoWrapEmail from './NoWrapEmail'
import StepIcon from './StepIcon.vue'

defineProps<{
  steps: ProcessStep[]
  /** The item that travels along the path. */
  item: GlyphName
  current: number
  isPlaying: boolean
}>()

const emit = defineEmits<{ select: [index: number] }>()

const actorClasses: Record<StepActor, string> = {
  rule: 'is-rule',
  ai: 'is-ai',
  'optional-ai': 'is-ai',
  person: 'is-person'
}
</script>

<template>
  <div
    class="path"
    :class="{ 'is-animating': isPlaying }"
  >
    <ol class="path__steps">
      <li
        v-for="(step, index) in steps"
        :key="step.icon"
        :class="[
          actorClasses[step.actor],
          { 'is-current': index === current, 'is-done': index < current }
        ]"
        @click="emit('select', index)"
      >
        <span class="path__icon">
          <StepIcon
            :actor="step.actor"
            :icon="step.icon"
          />
        </span>
        <i
          class="path__rail"
          aria-hidden="true"
        ><b /></i>
        <div class="path__text">
          <b>{{ actorLabels[step.actor] }}</b>
          <em
            v-if="step.actor === 'person'"
            aria-hidden="true"
          >{{ step.activity ?? 'decidindo' }}</em>
          <p><NoWrapEmail :text="step.text" /></p>
        </div>
      </li>
    </ol>
    <span
      class="path__token"
      aria-hidden="true"
    >
      <LineGlyph :name="item" />
    </span>
  </div>
</template>

<style scoped>
.path {
  position: relative;
  margin-top: 44px;
}

.path__steps {
  display: grid;
  grid-template-columns: repeat(5, 1fr);
}

.path__steps li {
  position: relative;
}

.path__steps li > div {
  padding: 16px 20px 0 0;
}

.path__icon {
  display: block;
}

.path__steps .path__icon {
  position: relative;
  z-index: 2;
  width: 88px;
}

.path__rail {
  position: absolute;
  left: 88px;
  right: -8px;
  top: 43px;
  height: 3px;
  background: #cfd3f3;
}

.path__steps li:last-child .path__rail {
  display: none;
}

.path__rail b {
  display: block;
  height: 100%;
  background: var(--indigo);
  transform-origin: 0 0;
}

.path__steps div > b {
  font: 600 16px/1.2 var(--font-text);
  color: var(--indigo-dark);
}

.path__steps .is-ai div > b {
  color: #0b6b54;
}

.path__steps .is-person div > b {
  color: var(--navy);
}

.path__steps em {
  font-style: normal;
  font-size: 16px;
  color: var(--navy);
  margin-left: 8px;
  opacity: 0;
}

.path__steps p {
  margin-top: 4px;
  font-size: 18px;
  line-height: 1.36;
  font-weight: 500;
  max-width: 21ch;
}

.path__token {
  position: absolute;
  left: 0;
  top: 0;
  z-index: 1;
  width: 44px;
  height: 44px;
  margin: -22px 0 0 -22px;
  display: none;
  place-items: center;
  background: var(--navy);
  border: 2px solid #fff;
  color: #fff;
  border-radius: 8px;
}

.path__token .glyph {
  width: 28px;
}

.is-animating .path__token {
  display: grid;
}

.is-animating li {
  cursor: pointer;
}

@media (min-width: 700px) and (max-width: 1023px) {
  .path__steps .path__icon,
  .path__steps .step-icon {
    width: 72px;
  }

  .path__steps .step-icon {
    height: 72px;
  }

  .path__rail {
    left: 72px;
    top: 35px;
  }

  .path__steps li > div {
    padding-right: 14px;
  }

  .path__steps p {
    font-size: 16px;
  }
}

@media (max-width: 699px) {
  .path {
    margin-top: 16px;
    touch-action: pan-y;
  }

  .path__steps {
    grid-template-columns: 1fr;
    gap: 14px;
  }

  .path__steps li {
    display: grid;
    grid-template-columns: 48px 1fr;
    gap: 12px;
  }

  .path__steps li > div {
    padding: 0;
  }

  .path__steps .path__icon,
  .path__steps .step-icon {
    width: 48px;
  }

  .path__steps .step-icon {
    height: 48px;
  }

  .path__steps p {
    max-width: none;
    margin-top: 0;
    line-height: 1.35;
  }

  .path__rail {
    display: none;
  }

  .js .path__steps {
    grid-template-columns: repeat(4, 1fr) 48px;
    gap: 0;
  }

  .js .path__steps li {
    display: contents;
  }

  .js .path__steps .path__icon {
    grid-row: 1;
    padding-bottom: 12px;
    cursor: pointer;
  }

  .js .path__steps .path__icon::after {
    content: '';
    position: absolute;
    left: 0;
    right: 0;
    bottom: 4px;
    height: 4px;
    background: var(--indigo);
    scale: 0 1;
    transition: scale 0.2s var(--ease-out);
  }

  .js .path__steps .is-current .path__icon::after {
    scale: 1;
  }

  .js .path__rail {
    display: block;
    position: relative;
    grid-row: 1;
    left: 48px;
    top: 22px;
    right: auto;
    width: calc(100% - 48px);
  }

  .js .path__steps li:last-child .path__rail {
    display: none;
  }

  .js .path__steps li:nth-child(1) > :is(.path__icon, .path__rail) {
    grid-column: 1;
  }

  .js .path__steps li:nth-child(2) > :is(.path__icon, .path__rail) {
    grid-column: 2;
  }

  .js .path__steps li:nth-child(3) > :is(.path__icon, .path__rail) {
    grid-column: 3;
  }

  .js .path__steps li:nth-child(4) > :is(.path__icon, .path__rail) {
    grid-column: 4;
  }

  .js .path__steps li:nth-child(5) > :is(.path__icon, .path__rail) {
    grid-column: 5;
  }

  .js .path__steps li > div {
    grid-row: 2;
    grid-column: 1/-1;
    opacity: 0;
    transition: opacity 0.22s;
  }

  .js .path__steps li.is-current > div {
    opacity: 1;
  }

  .path__token {
    width: 30px;
    height: 30px;
    margin: -15px 0 0 -15px;
    border-radius: 6px;
  }

  .path__token .glyph {
    width: 18px;
  }
}
</style>
