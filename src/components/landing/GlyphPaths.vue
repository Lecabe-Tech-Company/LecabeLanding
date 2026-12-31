<script setup lang="ts">
import { computed } from 'vue'
import { glyphs, type Glyph, type GlyphName } from '@/data/landing/glyphs'

const props = defineProps<{ name: GlyphName }>()

const glyph = computed<Glyph>(() => glyphs[props.name])
</script>

<template>
  <path :d="glyph.still" />
  <path
    v-if="glyph.motion"
    :d="glyph.motion.path"
    :class="glyph.motion.variant && `glyph__${glyph.motion.variant}`"
    :data-gesture="glyph.motion.gesture"
  />
</template>
