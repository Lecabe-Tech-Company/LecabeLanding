<script setup lang="ts">
import { computed } from 'vue'
import type { NumberInput } from '@/composables/landing/useHoursCalculator'
import { useRepeatOnHold } from '@/composables/landing/useRepeatOnHold'

const props = defineProps<{
  id: string
  modelValue: NumberInput
  /** Names the field in the labels of its buttons and slider. */
  name: string
  unit: string
  max: number
  /** The slider covers the common range; larger numbers can still be typed. */
  sliderMax: number
}>()
const emit = defineEmits<{ 'update:modelValue': [value: NumberInput] }>()

const MIN = 1
const amount = computed(() => Number(props.modelValue) || 0)
const sliderValue = computed(() => Math.min(props.sliderMax, Math.max(MIN, amount.value)))
const sliderFill = computed(() => (sliderValue.value - MIN) / (props.sliderMax - MIN))

/** Larger numbers move in larger steps, always landing on round values. */
const stepSize = (value: number): number => {
  if (value >= 100) return 10
  return value >= 20 ? 5 : 1
}

const nudge = (direction: 1 | -1): void => {
  const size = stepSize(amount.value)
  const next =
    direction > 0
      ? (Math.floor(amount.value / size) + 1) * size
      : (Math.ceil(amount.value / size) - 1) * size
  emit('update:modelValue', Math.min(props.max, Math.max(MIN, next)))
}

const decrease = useRepeatOnHold(() => nudge(-1))
const increase = useRepeatOnHold(() => nudge(1))

const readNumber = (event: Event): NumberInput => {
  const { value } = event.target as HTMLInputElement
  return value === '' ? '' : Number(value)
}
</script>

<template>
  <div class="number-field">
    <div class="number-field__stepper">
      <button
        type="button"
        :aria-label="`Diminuir: ${name}`"
        v-on="decrease"
      >
        <svg
          viewBox="0 0 16 16"
          aria-hidden="true"
        >
          <path d="M2 8H14" />
        </svg>
      </button>
      <input
        :id="id"
        type="number"
        inputmode="numeric"
        :min="MIN"
        :max="max"
        :value="modelValue"
        @input="emit('update:modelValue', readNumber($event))"
      >
      <button
        type="button"
        :aria-label="`Aumentar: ${name}`"
        v-on="increase"
      >
        <svg
          viewBox="0 0 16 16"
          aria-hidden="true"
        >
          <path d="M2 8H14M8 2V14" />
        </svg>
      </button>
    </div>
    <div class="number-field__range">
      <input
        type="range"
        :min="MIN"
        :max="sliderMax"
        :value="sliderValue"
        :style="{ '--fill': sliderFill }"
        :aria-label="`${name}, ajuste rápido`"
        @input="emit('update:modelValue', readNumber($event))"
      >
      <p aria-hidden="true">
        <span>{{ MIN }}</span>
        <span>{{ sliderMax }} {{ unit }}</span>
      </p>
    </div>
  </div>
</template>

<style scoped>
.number-field__stepper {
  background: #fff;
  border: 1.5px solid var(--control);
  border-radius: 8px;
  color: var(--night);
  transition:
    border-color 0.15s,
    box-shadow 0.15s;
}

.number-field__stepper:hover {
  border-color: var(--indigo);
}

.number-field__stepper:focus-within {
  border-color: var(--indigo);
  box-shadow: 0 0 0 4px #d5d8ff;
  outline: none;
}

.number-field__stepper input:focus-visible {
  outline: none;
}

.number-field {
  display: grid;
  grid-template-columns: 184px 1fr;
  gap: 24px;
  align-items: center;
}

.number-field__stepper {
  display: grid;
  grid-template-columns: 48px 1fr 48px;
  height: 60px;
  overflow: hidden;
}

.number-field__stepper button {
  border: 0;
  background: none;
  padding: 0;
  cursor: pointer;
  display: grid;
  place-items: center;
  color: var(--indigo-dark);
  touch-action: manipulation;
}

.number-field__stepper button:hover {
  background: #e9ebff;
}

.number-field__stepper button:active {
  background: #d5d8ff;
}

.number-field__stepper button:focus-visible {
  outline-offset: -4px;
  border-radius: 8px;
}

.number-field__stepper svg {
  width: 16px;
  stroke: currentColor;
  stroke-width: 2.4;
  fill: none;
}

.number-field__stepper input {
  width: 100%;
  border: 0;
  background: none;
  color: var(--night);
  font: 600 24px var(--font-display);
  text-align: center;
  padding: 0;
  appearance: textfield;
  -moz-appearance: textfield;
}

.number-field__stepper input::-webkit-inner-spin-button {
  appearance: none;
  margin: 0;
}

.number-field__range p {
  display: flex;
  justify-content: space-between;
  font-size: 14px;
  line-height: 1;
  color: var(--text-muted);
}

input[type='range'] {
  --fill: 0.5;
  appearance: none;
  display: block;
  width: 100%;
  height: 44px;
  margin: 0;
  background: none;
  cursor: pointer;
  border-radius: 8px;
}

input[type='range']::-webkit-slider-runnable-track {
  height: 8px;
  border-radius: 4px;
  background: linear-gradient(var(--indigo), var(--indigo)) 0 /
    calc(14px + (100% - 28px) * var(--fill)) 100% no-repeat #cfd3f3;
}

input[type='range']::-moz-range-track {
  height: 8px;
  border-radius: 4px;
  background: #cfd3f3;
}

input[type='range']::-moz-range-progress {
  height: 8px;
  border-radius: 4px;
  background: var(--indigo);
}

input[type='range']::-webkit-slider-thumb {
  appearance: none;
  width: 28px;
  height: 28px;
  margin-top: -10px;
  border-radius: 50%;
  background: #fff;
  border: 7px solid var(--indigo);
  box-shadow: 0 2px 6px #1e1e2f40;
  transition: border-width 0.15s;
}

input[type='range']::-moz-range-thumb {
  width: 14px;
  height: 14px;
  border-radius: 50%;
  background: #fff;
  border: 7px solid var(--indigo);
}

input[type='range']:active::-webkit-slider-thumb {
  border-width: 9px;
}

@media (max-width: 1023px) {
  .number-field__range p {
    font-size: 16px;
  }

  .number-field {
    grid-template-columns: 148px 1fr;
    gap: 16px;
  }

  .number-field__stepper {
    grid-template-columns: 44px 1fr 44px;
  }
}

@media (max-width: 699px) {
  .number-field__stepper {
    min-height: 0;
    height: 48px;
  }

  .number-field__stepper input {
    font-size: 22px;
  }

  .number-field__range p {
    display: none;
  }
}
</style>
