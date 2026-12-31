<script setup lang="ts">
import type { Period } from '@/data/landing/processes'

defineProps<{ modelValue: Period }>()
const emit = defineEmits<{ 'update:modelValue': [period: Period] }>()

const options: { value: Period; label: string }[] = [
  { value: 'week', label: 'por semana' },
  { value: 'month', label: 'por mês' }
]
</script>

<template>
  <fieldset class="period-switch">
    <legend class="visually-hidden">
      Período
    </legend>
    <template
      v-for="option in options"
      :key="option.value"
    >
      <input
        :id="`periodo-${option.value}`"
        type="radio"
        name="periodo"
        :class="`period-switch__${option.value}`"
        :value="option.value"
        :checked="option.value === modelValue"
        @change="emit('update:modelValue', option.value)"
      >
      <label :for="`periodo-${option.value}`">{{ option.label }}</label>
    </template>
  </fieldset>
</template>

<style scoped>
.period-switch {
  position: relative;
  display: grid;
  grid-template-columns: 1fr 1fr;
  border: 0;
  margin: 0;
  padding: 4px;
  background: #dfe2fb;
  border-radius: 8px;
  isolation: isolate;
}

.period-switch input {
  position: absolute;
  opacity: 0;
  width: 50%;
  height: 100%;
  margin: 0;
  top: 0;
  left: 0;
  cursor: pointer;
}

.period-switch .period-switch__month {
  left: 50%;
}

.period-switch label {
  position: relative;
  padding: 8px 16px;
  min-height: 40px;
  font-size: 16px;
  line-height: 24px;
  font-weight: 500;
  text-align: center;
  cursor: pointer;
  color: var(--navy);
  pointer-events: none;
}

.period-switch::before {
  content: '';
  position: absolute;
  z-index: -1;
  inset: 4px 50% 4px 4px;
  background: #fff;
  border-radius: 6px;
  box-shadow: 0 1px 3px #1e1e2f33;
  transition: transform 0.22s var(--ease-out);
}

.period-switch:has(.period-switch__month:checked)::before {
  transform: translateX(100%);
}

.period-switch:has(:focus-visible) {
  outline: 3px solid var(--indigo);
  outline-offset: 3px;
}

@media (max-width: 699px) {
  .period-switch {
    width: 100%;
  }
}

@media (max-width: 1023px), (pointer: coarse) {
  .period-switch label {
    min-height: 44px;
    padding-block: 10px;
  }
}
</style>
