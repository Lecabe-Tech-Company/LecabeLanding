<script setup lang="ts">
import GuidePage from '@/components/guides/GuidePage.vue'
import { purchaseInvoice } from '@/data/guides/purchaseInvoice'
</script>

<template>
  <GuidePage :guide="purchaseInvoice" />
</template>
