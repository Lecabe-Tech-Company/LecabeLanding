<script setup lang="ts">
import { processMap, recommendationLabels } from '@/data/landing/howWeWork'
import LineGlyph from './LineGlyph.vue'
</script>

<template>
  <figure class="process-map">
    <div class="process-map__sheet">
      <p class="process-map__title">
        Mapa do processo
      </p>
      <p class="process-map__subtitle">
        Conferência de nota fiscal de compra
      </p>
      <ul>
        <li
          v-for="entry in processMap"
          :key="entry.step"
          :class="`is-${entry.recommendation}`"
        >
          <span class="process-map__icon"><LineGlyph :name="entry.icon" /></span>
          <span>{{ entry.step }}</span>
          <em data-keep-clear>{{ recommendationLabels[entry.recommendation] }}</em>
        </li>
      </ul>
    </div>
    <figcaption>Exemplo ilustrativo de um mapa</figcaption>
  </figure>
</template>

<style scoped>
.process-map__sheet {
  background: var(--ice);
  padding: 36px clamp(20px, 3vw, 40px) 24px;
  --fold: 1;
  clip-path: polygon(
    0 0,
    calc(100% - 46px * var(--fold)) 0,
    100% calc(46px * var(--fold)),
    100% 100%,
    0 100%
  );
  position: relative;
}

.process-map__sheet::after {
  content: '';
  position: absolute;
  right: 0;
  top: 0;
  width: 46px;
  height: 48px;
  background: var(--indigo-light);
  clip-path: polygon(0 0, 100% 100%, 0 100%);
  transform: scale(var(--fold));
  transform-origin: 100% 0;
}

.process-map__title {
  font: 600 24px/1.1 var(--font-display);
}

.process-map__subtitle {
  color: var(--text-muted);
  margin: 4px 0 20px;
}

.process-map__sheet li {
  display: grid;
  grid-template-columns: 56px 1fr auto;
  gap: 12px;
  align-items: center;
  border-top: 1px solid var(--line);
  min-height: 64px;
  line-height: 1.3;
}

.process-map__sheet .process-map__icon {
  height: auto;
  margin: 0;
  border: 0;
}

.process-map__sheet .glyph {
  width: 36px;
  color: var(--indigo-dark);
}

.process-map__sheet .is-keep-with-team .glyph {
  color: var(--navy);
}

.process-map__sheet .is-leave-as-is .glyph {
  color: #5f647f;
}

.process-map__sheet em {
  font-style: normal;
  font-weight: 600;
  font-size: 16px;
  color: var(--night);
  text-align: right;
}

@media (min-width: 700px) and (max-width: 860px) {
  .process-map__sheet li {
    grid-template-columns: 44px 1fr;
    padding: 10px 0;
    gap: 2px 12px;
  }

  .process-map__sheet .process-map__icon {
    grid-row: 1/3;
  }

  .process-map__sheet em {
    text-align: left;
  }
}

@media (max-width: 699px) {
  .process-map {
    padding-top: 44px;
  }

  .process-map__sheet {
    padding: 22px 18px 8px;
  }

  .process-map__subtitle {
    margin-bottom: 10px;
    font-size: 16px;
  }

  .process-map__sheet li {
    grid-template-columns: 36px 1fr;
    padding: 8px 0;
    gap: 0 12px;
    min-height: 0;
    line-height: 1.25;
  }

  .process-map__sheet .process-map__icon {
    grid-row: 1/3;
  }

  .process-map__sheet .glyph {
    width: 30px;
  }

  .process-map__sheet em {
    text-align: left;
  }

  .process-map figcaption {
    margin-top: 10px;
  }
}
</style>
