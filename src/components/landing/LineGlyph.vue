<script setup lang="ts">
import type { GlyphName } from '@/data/landing/glyphs'
import GlyphPaths from './GlyphPaths.vue'

defineProps<{ name: GlyphName }>()
</script>

<template>
  <svg
    class="glyph"
    viewBox="0 0 48 48"
    aria-hidden="true"
  >
    <GlyphPaths :name="name" />
  </svg>
</template>
