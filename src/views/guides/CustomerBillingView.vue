<script setup lang="ts">
import GuidePage from '@/components/guides/GuidePage.vue'
import { customerBilling } from '@/data/guides/customerBilling'
</script>

<template>
  <GuidePage :guide="customerBilling" />
</template>
