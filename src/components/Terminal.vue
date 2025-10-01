<template>
  <section class="terminal-shell">
    <Header />
    <CommandArea />
  </section>
</template>

<script setup>
import Header from './Header.vue'
import CommandArea from './CommandArea.vue'
</script>

<style scoped>
.terminal-shell {
  width: 100%;
  max-width: 1200px;
  margin: 0 auto;
  background-color: #000;
  border-radius: 10px;
  box-shadow: 0 0 20px rgba(0, 255, 0, 0.3);
  overflow: hidden;
  position: relative;
}
</style>