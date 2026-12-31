<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import { refDebounced } from '@vueuse/core'
import type { HoursCalculator } from '@/composables/landing/useHoursCalculator'
import {
  assessHours,
  describeEquation,
  describeMonthlyCost,
  describeWorkdays,
  formatHours,
  formatRoundedHours
} from '@/utils/hoursCalculator'
import MonthGrid from './MonthGrid.vue'
import WhatsappCta from './WhatsappCta.vue'

const props = defineProps<{
  calculator: HoursCalculator
  shownHours: number
  filledHours: number
}>()

const root = ref<HTMLElement | null>(null)
const { workload, exactHours, hours, hourlyCost, whatsappUrl } = props.calculator

const verdict = computed(() => assessHours(exactHours.value))
const hasCost = computed(() => hourlyCost.value > 0 && exactHours.value > 0)

/** Screen readers hear the total once the visitor stops changing the numbers. */
const summary = computed(
  () => `${formatRoundedHours(hours.value)} horas gastas por mês. ${verdict.value}`
)
const settledSummary = refDebounced(summary, 700)
const announcement = ref('')
watch(settledSummary, text => {
  announcement.value = text
})

defineExpose({ root })
</script>

<template>
  <div
    ref="root"
    class="calculator__result"
  >
    <p class="calculator__hours">
      <span>{{ formatHours(shownHours) }}</span> horas gastas por mês
    </p>
    <p
      v-if="hasCost"
      class="calculator__money"
    >
      {{ describeMonthlyCost(hourlyCost, exactHours) }}
    </p>
    <MonthGrid :filled-hours="filledHours" />
    <p class="calculator__detail">
      {{ describeWorkdays(hours) }}
    </p>
    <p class="calculator__verdict">
      {{ verdict }}
    </p>
    <WhatsappCta
      variant="light"
      :href="whatsappUrl"
    >
      Enviar esta conta pelo WhatsApp
    </WhatsappCta>
    <p class="calculator__detail">
      {{ describeEquation(workload) }}
    </p>
    <p
      class="visually-hidden"
      aria-live="polite"
    >
      {{ announcement }}
    </p>
  </div>
</template>

<style scoped>
.calculator__result :focus-visible {
  outline-color: #fff;
}

.calculator__money {
  margin-top: 12px;
  font: 600 24px/1.25 var(--font-display);
}

.calculator__result {
  background: var(--indigo-dark);
  color: #fff;
  padding: clamp(28px, 4vw, 52px);
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  clip-path: polygon(0 0, 100% 0, 100% 100%, 34px 100%);
  padding-left: clamp(40px, 5vw, 68px);
}

.calculator__hours {
  font: 600 clamp(26px, 3vw, 36px) / 1.05 var(--font-display);
}

.calculator__hours span {
  display: block;
  font-size: clamp(88px, 10vw, 136px);
  line-height: 1;
  letter-spacing: -0.03em;
  margin-bottom: 4px;
  font-variant-numeric: tabular-nums;
}

.calculator__verdict {
  margin: 20px 0 24px;
  font-size: 20px;
  max-width: 38ch;
}

.calculator__detail {
  font-size: 16px;
  color: #dfe2ff;
}

.calculator__result .cta + .calculator__detail {
  margin-top: 16px;
}

@media (min-width: 700px) and (max-width: 1023px) {
  .calculator__result {
    padding: 32px 24px 32px 44px;
  }

  .calculator__result .cta {
    padding-inline: 28px 20px;
    font-size: 17px;
  }
}

@media (max-width: 699px) {
  .calculator__result .cta {
    width: 100%;
    justify-content: center;
    padding-inline: 28px 20px;
  }

  .calculator__result {
    clip-path: polygon(0 0, 100% 0, 100% 100%, 16px 100%);
    margin-inline: -12px;
    padding: 24px 20px 20px 36px;
  }

  .calculator__hours {
    font-size: 24px;
  }

  .calculator__hours span {
    font-size: 72px;
    margin-bottom: 0;
  }

  .calculator__money {
    font-size: 20px;
    margin-top: 8px;
  }

  .calculator__detail {
    line-height: 1.4;
  }

  .calculator__verdict {
    font-size: 17px;
    margin: 12px 0 16px;
  }

  .calculator__result .cta + .calculator__detail {
    margin-top: 10px;
  }
}
</style>
