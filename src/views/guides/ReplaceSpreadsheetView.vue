<script setup lang="ts">
import GuidePage from '@/components/guides/GuidePage.vue'
import { replaceSpreadsheet } from '@/data/guides/replaceSpreadsheet'
</script>

<template>
  <GuidePage :guide="replaceSpreadsheet" />
</template>
