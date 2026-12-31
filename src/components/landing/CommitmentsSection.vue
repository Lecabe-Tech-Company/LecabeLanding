<script setup lang="ts">
import { commitments } from '@/data/landing/commitments'
</script>

<template>
  <section class="commitments">
    <div class="wrap">
      <h2>O que vale em todo projeto</h2>
      <ul>
        <li
          v-for="commitment in commitments"
          :key="commitment.title"
          class="drawn-line"
        >
          <h3>{{ commitment.title }}</h3>
          <p>
            {{ commitment.text }}
            <template v-if="commitment.closing">
              <span class="desktop-only">{{ commitment.closing.full }}</span>
              <span class="mobile-only">{{ commitment.closing.short }}</span>
            </template>
          </p>
        </li>
      </ul>
    </div>
  </section>
</template>

<style scoped>
.commitments {
  background: var(--night);
  color: #fff;
}

.commitments ul {
  display: grid;
  grid-template-columns: 1.15fr 1fr;
  gap: 0 clamp(40px, 6vw, 96px);
  margin-top: 44px;
}

.commitments li {
  padding: 24px 0;
  --line-color: #4a4d68;
}

.commitments li:first-child {
  grid-row: 1/4;
  --line-color: var(--indigo-light);
  --line-thickness: 6px;
  padding-top: 32px;
}

.commitments p {
  margin-top: 8px;
  color: #d6daea;
}

.commitments li:first-child h3 {
  font-size: clamp(32px, 3.6vw, 48px);
  line-height: 1.06;
}

.commitments li:first-child p {
  font-size: 20px;
  margin-top: 16px;
  max-width: 36ch;
}

@media (max-width: 699px) {
  .commitments h2 {
    font-size: clamp(23px, 6.6vw, 30px);
    white-space: nowrap;
  }

  .commitments ul {
    grid-template-columns: 1fr 1fr;
    grid-auto-flow: dense;
    gap: 8px;
    margin-top: 16px;
  }

  .commitments li {
    padding: 14px;
    background: #2b2c45;
  }

  .commitments li::before {
    display: none;
  }

  .commitments li:first-child {
    grid-column: 1/-1;
    grid-row: auto;
    background: var(--indigo-dark);
    padding: 18px 16px;
  }

  .commitments li:first-child h3 {
    font-size: 26px;
  }

  .commitments li:first-child p {
    font-size: 17px;
    margin-top: 8px;
    color: #fff;
  }

  .commitments li:nth-child(3) {
    grid-column: 1/-1;
  }

  .commitments h3 {
    font-size: 18px;
    line-height: 1.2;
    text-wrap: wrap;
  }

  .commitments p {
    font-size: 16px;
    line-height: 1.4;
    margin-top: 4px;
  }
}

@media (max-width: 379px) {
  .commitments ul {
    grid-template-columns: 1fr;
    margin-top: 14px;
  }

  .commitments li {
    padding: 12px 14px;
  }

  .commitments h3 {
    font-size: 17px;
  }

  .commitments li:first-child {
    padding: 16px 14px;
  }

  .commitments li:first-child h3 {
    font-size: 24px;
  }
}
</style>
