<script setup lang="ts">
import { ref } from 'vue'
import type { HoursCalculator } from '@/composables/landing/useHoursCalculator'
import { useAnimatedHours } from '@/composables/landing/useAnimatedHours'
import { sectionIds, sectionLink } from '@/data/landing/navigation'
import { formatHours } from '@/utils/hoursCalculator'
import CalculatorResult from './CalculatorResult.vue'
import NumberField from './NumberField.vue'
import PeriodSwitch from './PeriodSwitch.vue'
import TaskSelect from './TaskSelect.vue'

const props = defineProps<{ calculator: HoursCalculator }>()
const { taskId, form, hasOwnNumbers, hours, selectTask, editWorkload } = props.calculator

const result = ref<InstanceType<typeof CalculatorResult> | null>(null)
const { shownHours, filledHours } = useAnimatedHours(hours, { result, hasOwnNumbers })
</script>

<template>
  <section
    :id="sectionIds.calculator"
    data-contact-place="calculadora"
    class="calculator"
  >
    <div class="wrap">
      <div class="calculator__form">
        <h2>Quanto tempo uma tarefa repetitiva toma da sua equipe?</h2>
        <p>Escolha a tarefa e troque os números pelos da sua empresa</p>
        <form
          class="calculator__fields"
          @submit.prevent
        >
          <div class="field">
            <label
              id="tarefa-rotulo"
              for="tarefa"
            >Tarefa</label>
            <TaskSelect
              :model-value="taskId"
              labelled-by="tarefa-rotulo"
              @update:model-value="selectTask"
            />
          </div>
          <div class="field">
            <div class="field__row">
              <label for="vezes">Quantas vezes acontece</label>
              <PeriodSwitch
                :model-value="form.period"
                @update:model-value="period => editWorkload({ period })"
              />
            </div>
            <NumberField
              id="vezes"
              :model-value="form.occurrences"
              name="Quantas vezes"
              unit="vezes"
              :max="5000"
              :slider-max="300"
              @update:model-value="occurrences => editWorkload({ occurrences })"
            />
          </div>
          <div class="field">
            <label
             
              for="minutos"
            >Minutos em cada vez</label>
            <NumberField
              id="minutos"
              :model-value="form.minutes"
              name="Minutos em cada vez"
              unit="min"
              :max="600"
              :slider-max="180"
              @update:model-value="minutes => editWorkload({ minutes })"
            />
          </div>
          <div class="field">
            <label
             
              for="custo"
            >
              <span class="desktop-only">Custo de uma hora da sua equipe <small>opcional, para ver em reais</small></span>
              <span class="mobile-only">Custo da hora <small>opcional</small></span>
            </label>
            <div class="money-field">
              <i aria-hidden="true">R$</i>
              <input
                id="custo"
                v-model.number="form.hourlyCost"
                type="number"
                inputmode="decimal"
                min="0"
                max="9999"
                placeholder="0"
              >
              <span aria-hidden="true">por hora</span>
            </div>
          </div>
        </form>
        <RouterLink
          class="mobile-only calculator__jump"
          :to="sectionLink(sectionIds.result)"
        >
          <span><b>{{ formatHours(hours) }}</b> horas por mês</span>
          <span>Ver resultado</span>
        </RouterLink>
      </div>
      <CalculatorResult
        :id="sectionIds.result"
        ref="result"
        :calculator="calculator"
        :shown-hours="shownHours"
        :filled-hours="filledHours"
      />
    </div>
  </section>
</template>

<style scoped>
.calculator__form h2 {
  font-size: clamp(32px, 3.5vw, 48px);
}

.calculator {
  background: var(--ice);
}

.calculator > .wrap {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: clamp(36px, 6vw, 96px);
  align-items: start;
}

.calculator__form > p {
  margin: 16px 0 28px;
  max-width: 44ch;
}

.field {
  margin-bottom: 28px;
}

.field:last-child {
  margin: 0;
}

.field > label,
.field__row > label {
  display: block;
  font-weight: 600;
  margin-bottom: 12px;
}

.field small {
  font-size: 16px;
  font-weight: 400;
  color: var(--text-muted);
  margin-left: 4px;
}

.field__row {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: center;
  gap: 4px 20px;
  margin-bottom: 12px;
}

.field__row > label {
  margin: 0;
}

.money-field {
  background: #fff;
  border: 1.5px solid var(--control);
  border-radius: 8px;
  color: var(--night);
  transition:
    border-color 0.15s,
    box-shadow 0.15s;
}

.money-field:hover {
  border-color: var(--indigo);
}

.money-field:focus-within {
  border-color: var(--indigo);
  box-shadow: 0 0 0 4px #d5d8ff;
  outline: none;
}

.money-field input:focus-visible {
  outline: none;
}

.money-field input {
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

.money-field input::-webkit-inner-spin-button {
  appearance: none;
  margin: 0;
}

.money-field {
  display: grid;
  grid-template-columns: auto 96px auto;
  align-items: center;
  height: 60px;
  padding: 0 16px;
  gap: 8px;
  width: fit-content;
}

.money-field i {
  font-style: normal;
  font-weight: 600;
  color: var(--indigo-dark);
}

.money-field span {
  color: var(--text-muted);
  font-size: 16px;
}

.money-field input {
  height: 56px;
  text-align: left;
}

.money-field input::placeholder {
  color: #6a6f94;
}

@media (max-width: 1023px) {
  .field {
    margin-bottom: 20px;
  }
}

@media (min-width: 700px) and (max-width: 1023px) {
  .calculator > .wrap {
    gap: 32px;
  }

  .field__row > label {
    flex-basis: 100%;
  }

  .field__row .period-switch {
    width: 100%;
  }

  .field small {
    display: block;
    margin: 0;
  }
}

@media (max-width: 699px) {
  .calculator__form h2 {
    font-size: clamp(26px, 7.5vw, 32px);
  }

  .calculator > .wrap {
    grid-template-columns: 1fr;
    gap: 28px;
    padding-bottom: 20px;
  }

  .calculator__form > p {
    display: none;
  }

  .calculator__fields {
    margin-top: 16px;
  }

  .field__row {
    margin-bottom: 8px;
  }

  .field__row > label {
    flex-basis: 100%;
    margin-bottom: 2px;
  }

  .field {
    margin-bottom: 14px;
  }

  .field > label {
    margin-bottom: 6px;
  }

  .field small {
    display: inline;
    margin: 0;
  }

  .money-field {
    min-height: 0;
    height: 48px;
    flex: none;
    grid-template-columns: auto 52px auto;
    padding: 0 12px;
    white-space: nowrap;
  }

  .money-field input {
    height: 44px;
    font-size: 22px;
  }

  .field:last-child {
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 12px;
  }

  .field:last-child > label {
    margin: 0;
  }

  .mobile-only.calculator__jump {
    display: flex !important;
    justify-content: space-between;
    align-items: center;
    gap: 12px;
    margin-top: 16px;
    min-height: 48px;
    padding: 8px 16px;
    background: #dfe2fb;
    color: var(--navy);
    font-weight: 600;
    text-decoration: none;
  }

  .calculator__jump span + span {
    text-decoration: underline;
    text-underline-offset: 5px;
  }

  .calculator__jump b {
    font: 600 22px/1 var(--font-display);
  }
}
</style>
