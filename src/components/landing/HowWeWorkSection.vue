<script setup lang="ts">
import { ref } from 'vue'
import { useStepper } from '@/composables/landing/useStepper'
import { workStages } from '@/data/landing/howWeWork'
import { sectionIds } from '@/data/landing/navigation'
import ProcessMap from './ProcessMap.vue'
import StepControls from './StepControls.vue'

const list = ref<HTMLElement | null>(null)
const { current, isPhone, goTo } = useStepper(workStages.length, { area: list })
</script>

<template>
  <section
    :id="sectionIds.howWeWork"
    class="how-we-work"
  >
    <div class="wrap">
      <h2>Como trabalhamos</h2>
      <div class="two-columns">
        <div>
          <ol
            ref="list"
            class="how-we-work__steps"
          >
            <li
              v-for="(stage, index) in workStages"
              :key="stage.title"
              :class="{ 'is-current': index === current, 'is-done': index < current }"
              @click="isPhone && goTo(index)"
            >
              <h3>{{ stage.title }}</h3>
              <p>{{ stage.text }}</p>
            </li>
          </ol>
          <StepControls
            :current="current"
            :count="workStages.length"
            previous-label="Passo anterior"
            next-label="Próximo passo"
            @go="goTo"
          />
        </div>
        <ProcessMap />
      </div>
    </div>
  </section>
</template>

<style scoped>
.how-we-work .two-columns {
  margin-top: 44px;
  align-items: start;
  counter-reset: n;
}

.how-we-work__steps li {
  counter-increment: n;
  display: grid;
  grid-template-columns: 62px 1fr;
  padding-bottom: 36px;
  position: relative;
}

.how-we-work__steps li::before {
  content: counter(n);
  grid-row: 1/3;
  font: 600 48px/0.8 var(--font-display);
  color: var(--step-color, var(--indigo));
}

.how-we-work__steps p {
  margin-top: 8px;
  max-width: 46ch;
}

.how-we-work__steps li:not(:last-child)::after {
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
  .how-we-work__steps li {
    grid-template-columns: 50px 1fr;
    padding-bottom: 28px;
  }
}

@media (max-width: 699px) {
  .how-we-work .two-columns {
    gap: 0;
    margin-top: 20px;
  }

  .how-we-work__steps {
    display: grid;
    gap: 20px;
  }

  .how-we-work__steps li {
    grid-template-columns: 46px 1fr;
    padding: 0;
  }

  .how-we-work__steps li::before {
    font-size: 40px;
  }

  .how-we-work__steps li:not(:last-child)::after {
    display: none;
  }

  .js .how-we-work__steps {
    grid-template-columns: repeat(3, 1fr) 48px;
    gap: 0;
    touch-action: pan-y;
  }

  .js .how-we-work__steps li {
    display: contents;
    counter-increment: none;
  }

  .js .how-we-work__steps li::before {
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

  .js .how-we-work__steps li:is(.is-current, .is-done)::before {
    background: var(--indigo);
    color: #fff;
  }

  .js .how-we-work__steps li.is-current::before {
    background: var(--navy);
  }

  .js .how-we-work__steps li:not(:last-child)::after {
    display: block;
    position: static;
    grid-row: 1;
    width: calc(100% - 48px);
    height: 3px;
    margin: 22px 0 0 48px;
    background: #cfd3f3;
    transform: none;
  }

  .js .how-we-work__steps li.is-done:not(:last-child)::after {
    background: var(--indigo);
  }

  .js .how-we-work__steps li:nth-child(1)::before,
  .js .how-we-work__steps li:nth-child(1)::after {
    grid-column: 1;
  }

  .js .how-we-work__steps li:nth-child(2)::before,
  .js .how-we-work__steps li:nth-child(2)::after {
    grid-column: 2;
  }

  .js .how-we-work__steps li:nth-child(3)::before,
  .js .how-we-work__steps li:nth-child(3)::after {
    grid-column: 3;
  }

  .js .how-we-work__steps li:nth-child(4)::before {
    grid-column: 4;
  }

  .js .how-we-work__steps :is(h3, p) {
    grid-column: 1/-1;
    opacity: 0;
    transition: opacity 0.22s;
  }

  .js .how-we-work__steps .is-current :is(h3, p) {
    opacity: 1;
  }

  .js .how-we-work__steps h3 {
    grid-row: 2;
    margin-top: 16px;
    align-self: end;
    font-size: 22px;
  }

  .js .how-we-work__steps p {
    grid-row: 3;
  }
}
</style>
