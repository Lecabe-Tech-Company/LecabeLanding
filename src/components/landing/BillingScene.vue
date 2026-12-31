<script setup lang="ts">
import { ref } from 'vue'
import { RESULT_COLUMN, STATION_X } from '@/animations/landing/billingScene'
import { useBillingScene } from '@/composables/landing/useBillingScene'
import {
  billingRows,
  exceptionAction,
  manualActions,
  manualMinutes,
  minutesPerRow,
  automatedMinutes,
  sceneDescription,
  stations
} from '@/data/landing/billingScene'
import GlyphPaths from './GlyphPaths.vue'
import PlaybackIcon from './PlaybackIcon.vue'
import TimeComparison from './TimeComparison.vue'

const scene = ref<HTMLElement | null>(null)
const { clock, isPaused, motionAllowed } = useBillingScene(scene)

const ROW_HEIGHT = 44
const rowTop = (index: number): number => ROW_HEIGHT * (index + 1)
const textBaseline = (index: number): number => 73 + ROW_HEIGHT * index

const wires = [
  'M34 220V318H56',
  'M132 318H195',
  'M272 318H335',
  'M370 360V440',
  'M370 400H90V440',
  'M230 400V440',
  'M412 318H468',
  'M510 360V440'
]

const resultCards = billingRows.map(({ client, status }, index) => {
  const x = STATION_X[RESULT_COLUMN[index]]
  return { client, status, x: x + 4, outline: `M${x - 64} 440H${x + 64}V512H${x - 53}Z` }
})

/** The last action of the exception is a conversation, not a payment. */
const actionLabel = (row: number, action: number): string =>
  billingRows[row].isException && action === manualActions.length - 1
    ? exceptionAction
    : manualActions[action].label
</script>

<template>
  <figure
    ref="scene"
    class="scene"
  >
    <svg
      class="scene__canvas"
      viewBox="19 2 562 512"
      role="img"
      :aria-label="sceneDescription"
    >
      <g data-keep-clear>
        <rect
          class="sheet"
          x="20"
          y="4"
          width="560"
          height="216"
        />
        <g
          v-for="(row, index) in billingRows"
          :key="row.client"
          class="row"
        >
          <rect
            class="row__background"
            x="20"
            :y="rowTop(index)"
            width="560"
            :height="ROW_HEIGHT"
          />
          <path
            class="sheet__line"
            :d="`M20 ${rowTop(index + 1)}H580`"
          />
          <text
            x="34"
            :y="textBaseline(index)"
          >{{ row.client }}</text>
          <text
            class="sheet__due"
            x="152"
            :y="textBaseline(index)"
          >{{ row.dueDate }}</text>
          <text
            v-for="(action, step) in manualActions"
            :key="action.label"
            class="row__action"
            x="238"
            :y="textBaseline(index)"
          >{{ actionLabel(index, step) }}</text>
          <text
            class="row__status"
            x="238"
            :y="textBaseline(index)"
          >{{ row.status }}</text>
          <text
            class="row__time"
            x="566"
            :y="textBaseline(index)"
          >{{ Math.round(clock.rows[index]) }} min</text>
          <text
            class="row__waiting"
            x="566"
            :y="textBaseline(index)"
          >espera</text>
        </g>
        <path
          class="sheet__header"
          d="M20 4H580V44H20Z"
        />
        <path
          class="sheet__line sheet__client-line"
          d="M140 44V220"
        />
        <path
          class="sheet__line"
          d="M484 44V220"
        />
        <path
          class="sheet__line sheet__due"
          d="M224 44V220"
        />
        <text
          class="sheet__title"
          x="34"
          y="31"
        >Cliente</text>
        <text
          class="sheet__title sheet__due"
          x="152"
          y="31"
        >Vence</text>
        <text
          class="sheet__title sheet__action-title"
          x="238"
          y="31"
        >O que a equipe faz</text>
        <text
          class="sheet__title row__time"
          x="566"
          y="31"
        >Tempo</text>
      </g>

      <path
        v-for="wire in wires"
        :key="`track-${wire}`"
        class="wire-track"
        :d="wire"
      />
      <path
        v-for="wire in wires"
        :key="wire"
        class="wire"
        :d="wire"
      />

      <g
        v-for="row in billingRows"
        :key="row.client"
        class="token"
        transform="translate(-99 -99)"
      >
        <rect
          x="-26"
          y="-17"
          width="52"
          height="34"
        />
        <path d="M-16 -5H16M-16 5H6" />
      </g>

      <template
        v-for="(station, index) in stations"
        :key="station.label"
      >
        <text
          class="station-label"
          :x="STATION_X[index]"
          y="264"
        >{{ station.label }}</text>
        <g
          class="station"
          :class="{ 'station--person': station.isPerson }"
          :transform="`translate(${STATION_X[index]} 318)`"
          data-keep-clear
        >
          <g class="station__scale">
            <template v-if="station.isPerson">
              <circle
                class="station__pulse"
                r="42"
              />
              <circle
                class="station__shape"
                r="42"
              />
            </template>
            <path
              v-else
              class="station__shape"
              d="M-42 -42H42V42H-29Z"
            />
            <g :transform="`translate(${station.isPerson ? -27 : -25} -27) scale(1.12)`">
              <GlyphPaths :name="station.icon" />
            </g>
          </g>
        </g>
      </template>

      <g
        v-for="card in resultCards"
        :key="card.client"
        class="result"
        data-keep-clear
      >
        <path
          class="result__slot"
          :d="card.outline"
        />
        <g class="result__content">
          <path
            class="result__card"
            :d="card.outline"
          />
          <text
            :x="card.x"
            y="470"
          >{{ card.client }}</text>
          <text
            class="result__status"
            :x="card.x"
            y="496"
          >{{ card.status }}</text>
        </g>
      </g>

      <path
        class="cursor"
        d="M0 0L0 25L6.5 19L11 29L15.5 27L11 17.5L19.5 17Z"
        transform="translate(-99 -99)"
      />
    </svg>

    <figcaption>
      <p class="visually-hidden">
        Tempo da equipe com quatro cobranças, em um exemplo: {{ manualMinutes }} minutos à mão e
        {{ automatedMinutes }} minutos com a automação.
      </p>
      <TimeComparison
        :manual="clock.rows.reduce((total, minutes) => total + minutes, 0)"
        :automated="clock.automated"
        :longest="manualMinutes"
      />
      <p class="scene__note">
        Exemplo com {{ minutesPerRow }} minutos por cobrança, sem contar a espera pela resposta.
        Automatizado, só a exceção ocupa a equipe.
      </p>
    </figcaption>
    <button
      v-if="motionAllowed"
      type="button"
      class="scene__toggle"
      @click="isPaused = !isPaused"
    >
      <PlaybackIcon :is-paused="isPaused" />
      <span>{{ isPaused ? 'Continuar animação' : 'Pausar animação' }}</span>
    </button>
  </figure>
</template>

<style scoped>
.scene {
  grid-column: 2;
  grid-row: 1/3;
  position: relative;
}

.scene__canvas .station {
  fill: none;
  stroke-width: 2.6;
  stroke-linejoin: miter;
}

.scene__toggle {
  font: 500 16px/1.2 var(--font-text);
  background: none;
  border: 0;
  color: inherit;
  min-height: 44px;
  padding: 0;
  cursor: pointer;
  text-decoration: underline;
  text-underline-offset: 5px;
}

.scene__canvas {
  display: block;
  width: 100%;
  height: auto;
  overflow: visible;
  pointer-events: none;
}

.scene__canvas text {
  font: 500 21px var(--font-text);
  fill: var(--night);
}

.scene__canvas .sheet,
.scene__canvas .row__background {
  fill: #fff;
}

.scene__canvas .sheet__header {
  fill: #dfe2ff;
}

.scene__canvas .sheet__title {
  font-weight: 600;
  fill: var(--navy);
}

.scene__canvas .sheet__line {
  stroke: #cfd3f3;
  stroke-width: 1.5;
  fill: none;
}

.scene__canvas .row__status {
  font-weight: 600;
  fill: var(--indigo-dark);
}

.scene__canvas .row {
  opacity: 1;
}

.scene__canvas .wire-track,
.scene__canvas .wire {
  fill: none;
  stroke-width: 4;
}

.scene__canvas .wire-track {
  stroke: #8a8cff;
}

.scene__canvas .wire {
  stroke: #fff;
}

.scene__canvas .station__shape {
  fill: #fff;
}

.scene__canvas .station {
  stroke: var(--indigo-dark);
  color: var(--indigo-dark);
}

.scene__canvas .station--person {
  stroke: #fff;
  color: #fff;
}

.scene__canvas .station--person .station__shape {
  fill: var(--navy);
  stroke: none;
}

.scene__canvas .station .station__shape {
  stroke: none;
}

.scene__canvas .station__pulse {
  stroke: #fff;
  stroke-width: 4;
  fill: none;
  opacity: 0;
}

.scene__canvas .token rect {
  fill: #fff;
  stroke: var(--navy);
  stroke-width: 3;
}

.scene__canvas .token path {
  stroke: var(--indigo);
  stroke-width: 4;
  fill: none;
}

.scene__canvas .result__slot {
  fill: none;
  stroke: #a5a7ff;
  stroke-width: 2;
  stroke-dasharray: 6 5;
}

.scene__canvas .result__card {
  fill: var(--navy);
  stroke: var(--navy);
  stroke-width: 3;
}

.scene__canvas .result text {
  text-anchor: middle;
  font-size: 20px;
  fill: #fff;
}

.scene__canvas .result .result__status {
  font-weight: 600;
  fill: var(--mint);
}

.scene__canvas .cursor {
  fill: var(--night);
  stroke: #fff;
  stroke-width: 2;
}

.scene__canvas .token,
.scene__canvas .cursor,
.scene__canvas .row__action,
.scene__canvas .row__waiting {
  opacity: 0;
}

.scene__canvas .row__time,
.scene__canvas .row__waiting {
  text-anchor: end;
  font-variant-numeric: tabular-nums;
}

.scene__canvas .row .row__time {
  font-weight: 600;
}

.scene__canvas .row__waiting {
  fill: #5f647f;
}

.scene__canvas .station-label {
  text-anchor: middle;
  fill: #fff;
  font-weight: 600;
  font-size: 20px;
}

figure.scene figcaption {
  margin: 20px 0 4px;
  color: #fff;
  font-size: 16px;
}

.scene__note {
  margin-top: 12px;
  font-size: 16px;
  line-height: 1.45;
}

.scene__toggle {
  display: inline-flex;
  align-items: center;
  gap: 8px;
}

.scene__toggle svg {
  width: 14px;
  fill: #fff;
}

@media (max-width: 1023px) {
  .scene__canvas text {
    font-size: 26px;
  }

  .scene__canvas .sheet__due {
    display: none;
  }

  .scene__canvas :is(.row__action, .row__status, .sheet__action-title) {
    transform: translateX(-76px);
  }

  .scene__canvas .sheet__client-line {
    transform: translateX(10px);
  }

  .scene__canvas .station-label {
    font-size: 25px;
  }

  .scene__canvas .result text {
    font-size: 22px;
  }
}

@media (max-width: 699px) {
  .scene {
    order: 2;
    grid-column: 1;
    grid-row: auto;
    max-width: 600px;
    padding-top: 40px;
  }

  figure.scene figcaption {
    margin: 12px 0 0;
  }

  .scene__note {
    margin-top: 8px;
  }
}
</style>
