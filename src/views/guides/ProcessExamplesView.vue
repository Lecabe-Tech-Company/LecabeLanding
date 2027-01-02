<script setup lang="ts">
import GuidePage from '@/components/guides/GuidePage.vue'
import { processExamples } from '@/data/guides/processExamples'
</script>

<template>
  <GuidePage :guide="processExamples" />
</template>
