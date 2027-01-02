<script setup lang="ts">
import { computed, nextTick, ref } from 'vue'
import { guides } from '@/data/guides'
import { whatsappLinks } from '@/data/landing/contact'
import { processExamples } from '@/data/landing/processes'
import LineGlyph from './LineGlyph.vue'
import ProcessPanel from './ProcessPanel.vue'

const emit = defineEmits<{ select: [processId: string] }>()

const activeIndex = ref(0)
const tabs = ref<HTMLButtonElement[]>([])
const panels = ref<InstanceType<typeof ProcessPanel>[]>([])
const activePanel = computed(() => panels.value[activeIndex.value])

const activate = async (index: number): Promise<void> => {
  activeIndex.value = index
  emit('select', processExamples[index].id)
  await nextTick()
  activePanel.value.rewind()
}

const moveFocus = async (offset: number): Promise<void> => {
  await activate((activeIndex.value + offset + processExamples.length) % processExamples.length)
  tabs.value[activeIndex.value].focus()
}
</script>

<template>
  <section
    class="wrap examples"
    data-contact-place="exemplos"
    aria-labelledby="exemplos"
  >
    <h2
      id="exemplos"
      class="visually-hidden"
    >
      Exemplos de processos automatizados
    </h2>
    <div class="examples__card">
      <p class="examples__prompt">
        Escolha o que mais parece com a sua rotina
      </p>
      <div
        class="examples__tabs"
        role="tablist"
        aria-label="Escolha um processo"
      >
        <button
          v-for="(process, index) in processExamples"
          :id="`aba-${process.id}`"
          :key="process.id"
          ref="tabs"
          type="button"
          role="tab"
          :aria-controls="`painel-${process.id}`"
          :aria-selected="index === activeIndex"
          :tabindex="index === activeIndex ? 0 : -1"
          @click="activate(index)"
          @keydown.right.prevent="moveFocus(1)"
          @keydown.left.prevent="moveFocus(-1)"
        >
          <LineGlyph :name="process.icon" />{{ process.label }}
        </button>
      </div>
      <p class="examples__other">
        <strong>Sua rotina é outra?</strong> Contrato, cadastro, agendamento e prestação de contas
        costumam ter etapas parecidas.
        <RouterLink :to="guides.processExamples.path">
          Veja exemplos por área
        </RouterLink>
        ou
        <a
          :href="whatsappLinks.otherProcess"
          target="_blank"
          rel="noopener noreferrer"
        >conte qual é a sua</a>.
      </p>
      <ProcessPanel
        v-for="(process, index) in processExamples"
        :key="process.id"
        ref="panels"
        :process="process"
        :is-active="index === activeIndex"
      />
      <div class="examples__footer">
        <p class="examples__note">
          <span class="desktop-only">Exemplos ilustrativos. O caminho muda conforme a empresa e os sistemas que ela usa.</span>
          <span class="mobile-only">Exemplo ilustrativo</span>
        </p>
        <a
          class="mobile-only"
          :href="whatsappLinks.otherProcess"
          target="_blank"
          rel="noopener noreferrer"
        >Sua rotina é outra?</a>
        <button
          v-if="activePanel?.motionAllowed"
          type="button"
          class="examples__replay"
          @click="activePanel.toggle()"
        >
          {{ activePanel.isPlaying ? 'Mostrar todas as etapas' : 'Ver o caminho de novo' }}
        </button>
      </div>
    </div>
  </section>
</template>

<style scoped>
.examples__card :focus-visible {
  outline-color: var(--indigo) !important;
}

section.examples {
  padding-block: 0 clamp(28px, 4vw, 56px);
}

.examples__card {
  background: #fff;
  color: var(--night);
  padding: 0 clamp(20px, 3vw, 44px) 28px;
}

.examples__prompt {
  font: 600 20px/1.2 var(--font-display);
  padding: 28px 0 4px;
}

.examples__tabs {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  padding-top: 12px;
}

.examples__tabs button {
  border: 1.5px solid var(--control);
  border-radius: 8px;
  background: #fff;
  font: 500 18px/1.2 var(--font-text);
  color: var(--indigo-dark);
  min-height: 52px;
  padding: 12px 24px;
  cursor: pointer;
}

.examples__tabs .glyph {
  display: none;
}

.examples__tabs button:hover {
  border-color: var(--indigo);
}

.examples__tabs [aria-selected='true'] {
  background: var(--indigo);
  border-color: var(--indigo);
  color: #fff;
}

.examples__note {
  font-size: 14px;
  color: var(--text-muted);
}

.examples__other {
  margin-top: 16px;
}

.examples__other a {
  color: var(--indigo-dark);
  font-weight: 600;
  text-underline-offset: 4px;
}

.examples__footer {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: center;
  gap: 8px 24px;
  margin-top: 12px;
}

.examples__replay {
  font: 500 16px/1.2 var(--font-text);
  background: none;
  border: 0;
  color: inherit;
  min-height: 44px;
  padding: 0;
  cursor: pointer;
  text-decoration: underline;
  text-underline-offset: 5px;
  color: var(--indigo-dark);
  font-weight: 600;
}

@media (max-width: 1100px) {
  .examples__tabs button {
    font-size: 16px;
    padding: 12px 16px;
  }
}

@media (max-width: 1023px) {
  .examples__note {
    font-size: 16px;
    line-height: 1.45;
  }

  .examples__card {
    display: flex;
    flex-direction: column;
  }

  .examples__other {
    order: 3;
    margin-top: 20px;
    padding-top: 20px;
    border-top: 1px solid var(--line);
  }

  .examples__tabs {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: 8px;
  }

  .examples__tabs button {
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    align-items: flex-start;
    gap: 12px;
    min-height: 104px;
    padding: 14px;
    font-size: 17px;
    text-align: left;
  }

  .examples__tabs .glyph {
    display: block;
    width: 32px;
  }
}

@media (max-width: 699px) {
  section.examples {
    width: calc(100% - 16px);
    padding-bottom: 24px;
  }

  .examples__card {
    padding: 0 16px 8px;
  }

  .examples__prompt {
    font-size: 18px;
    padding: 16px 0 0;
  }

  .examples__tabs {
    grid-template-columns: 1fr 1fr;
    padding-top: 10px;
  }

  .examples__tabs button {
    flex-direction: row;
    justify-content: flex-start;
    align-items: center;
    gap: 8px;
    min-height: 52px;
    padding: 6px 10px;
    font-size: 16px;
    line-height: 1.15;
  }

  .examples__tabs .glyph {
    width: 24px;
  }

  .examples__other {
    display: none;
  }

  .examples__footer {
    margin-top: 4px;
  }

  .examples__footer .examples__replay {
    display: none;
  }

  .examples__footer a {
    color: var(--indigo-dark);
    font-weight: 600;
    text-underline-offset: 4px;
    padding: 10px 0;
  }
}

@media (max-width: 1023px), (pointer: coarse) {
  .examples__other a {
    padding-block: 12px;
  }
}
</style>
