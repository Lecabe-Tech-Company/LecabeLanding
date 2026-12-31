<script setup lang="ts">
import { computed } from 'vue'
import type { GlyphName } from '@/data/landing/glyphs'
import type { StepActor } from '@/data/landing/processes'
import GlyphPaths from './GlyphPaths.vue'

const props = defineProps<{ actor: StepActor; icon: GlyphName }>()

/** The three pieces of the Lecabe symbol: block for rules, diagonal for AI, circle for people. */
const pieces = {
  rule: { modifier: 'step-icon--rule', path: 'M1.5 1.5H86.5V86.5H15.8Z', glyphX: 19 },
  ai: { modifier: 'step-icon--ai', path: 'M24 1.5H86.5V52L64 86.5H1.5V36Z', glyphX: 17 },
  person: { modifier: 'step-icon--person', path: null, glyphX: 17 }
} as const

const piece = computed(() => pieces[props.actor === 'optional-ai' ? 'ai' : props.actor])
</script>

<template>
  <svg
    class="step-icon"
    :class="piece.modifier"
    viewBox="0 0 88 88"
    aria-hidden="true"
    data-keep-clear
  >
    <path
      v-if="piece.path"
      class="step-icon__shape"
      :d="piece.path"
    />
    <template v-else>
      <circle
        class="step-icon__pulse"
        cx="44"
        cy="44"
        r="42.5"
      />
      <circle
        class="step-icon__shape"
        cx="44"
        cy="44"
        r="42.5"
      />
    </template>
    <g :transform="`translate(${piece.glyphX} 17) scale(1.12)`">
      <GlyphPaths :name="icon" />
    </g>
  </svg>
</template>
