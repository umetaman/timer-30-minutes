<script setup lang="ts">
defineProps<{
  progress: number
}>()
</script>

<template lang="pug">
div.progress-bar
    div.bar(:style="{ width: progress + '%' }")
</template>

<style lang="sass" scoped>
.progress-bar
  position: relative
  width: 100%
  height: 1.5rem
  background-color: #e0e0e0
  overflow: hidden

  .bar
    height: 100%
    background-color: #76c7c0
</style>
