<script setup lang="ts">
import ProgressBar from '~/components/progress-bar.vue'

const startTime = ref(Date.now())
const currentTime = ref(Date.now())
const duration = ref(30 * 60 * 1000)
const progress = ref(0)
const handleInterval = ref<NodeJS.Timeout | null>(null)
const isPlaying = computed(() => handleInterval.value !== null)

const classButtonIcon = computed(() =>
  isPlaying.value ? 'icon-pause' : 'icon-play',
)

const timecode = computed(() => {
  const elapsed = currentTime.value - startTime.value
  return `${formatMiliseconds(elapsed)} / ${formatMiliseconds(duration.value)}`
})

const onClickPlay = () => {
  if (handleInterval.value) {
    clearInterval(handleInterval.value)
  }

  if (!isPlaying.value) {
    startTime.value = Date.now()
    currentTime.value = Date.now()
    const interval = setInterval(() => {
      currentTime.value = Date.now()
      const elapsed = currentTime.value - startTime.value
      progress.value = (elapsed / duration.value) * 100

      if (elapsed >= duration.value) {
        clearInterval(interval)
        handleInterval.value = null
        progress.value = 100
      }
    }, 1000 / 30)

    handleInterval.value = interval
  }
  else {
    handleInterval.value = null
  }
}

</script>

<template lang="pug">
div.container
  div.progress-bar-container
    ProgressBar(:progress="progress")
  div.controls
    button.timer-button(:class="[classButtonIcon]" @click="onClickPlay")
    p.timer-text
      span.timer-text-percentage {{ Math.floor(progress) }}%
      span.timer-text-time {{ timecode }}
</template>

<style lang="sass" scoped>
div.container
  position: relative
  width: 100%
  height: 100%
  display: flex
  flex-direction: column
  justify-content: center
  align-items: center

  div.controls, div.progress-bar-container
    position: absolute
    width: 100%
    height: 100%
  .progress-bar
    height: 100%

button.timer-button
  width: 5rem
  height: 5rem
  background-color: red
  mask-size: contain
  mask-repeat: no-repeat
  mask-position: center

  &.icon-play
    mask-image: url("~/assets/timer-play.svg")
  &.icon-pause
    mask-image: url("~/assets/timer-pause.svg")
    background-color: #999

  &::active
    opacity: 0.65

div.controls
  display: flex
  flex-direction: column
  justify-content: center
  align-items: center
  gap: 1rem

  p.timer-text
    color: #333
    font-size: 2rem
    text-align: center
    display: flex
    flex-direction: column
    align-items: center
    justify-content: center

    span.timer-text-percentage
      font-weight: bold
      margin-right: 0.5rem
</style>
