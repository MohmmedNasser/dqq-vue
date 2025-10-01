<template>
  <h1 class="text-main font-bold text-2xl mt-5">
    {{ title }}
  </h1>
</template>

<script setup lang="ts">
defineProps<{
  title: string
}>()
</script>

<style scoped></style>
