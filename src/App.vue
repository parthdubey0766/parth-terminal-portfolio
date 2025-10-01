<template>
  <div class="app-content">
    <div v-if="isLoading" class="loading-container">
      <Loader />
    </div>
    <div v-else class="terminal-container">
      <Terminal />
    </div>
    <div class="scene-orbits">
      <div class="scene-orbit"></div>
      <div class="scene-orbit"></div>
      <div class="scene-orbit"></div>
      <div class="scene-orbit"></div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import Loader from './components/Loader.vue'
import Terminal from './components/Terminal.vue'

const isLoading = ref(true)

onMounted(() => {
  setTimeout(() => {
    isLoading.value = false
  }, 3000)
})
</script>

<style scoped>
.app-content {
  width: 100%;
  height: 100vh;
  display: flex;
  justify-content: center;
  align-items: center;
  position: relative;
}

.loading-container,
.terminal-container {
  width: 100%;
  max-width: 1200px;
}
</style>
