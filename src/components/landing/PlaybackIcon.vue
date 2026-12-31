<script setup lang="ts">
defineProps<{ isPaused: boolean }>()
</script>

<template>
  <svg
    viewBox="0 0 16 16"
    aria-hidden="true"
  >
    <path :d="isPaused ? 'M3 1.5L14 8L3 14.5Z' : 'M3 2H6.5V14H3ZM9.5 2H13V14H9.5Z'" />
  </svg>
</template>
