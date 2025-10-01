<template>
  <header class="terminal-header">
    <pre class="terminal-logo">{{ logo }}</pre>
    <p class="terminal-intro">
      Welcome to Parth's Interactive Terminal Portfolio<br>
      Type 'help' to see available commands
    </p>
  </header>
</template>

<script setup>
const logo = `
 ███████╗██╗  ██╗██╗██╗   ██╗ █████╗
 ██╔════╝██║  ██║██║██║   ██║██╔══██╗
 ███████╗███████║██║██║   ██║███████║
 ╚════██║██╔══██║██║╚██╗ ██╔╝██╔══██║
 ███████║██║  ██║██║ ╚████╔╝ ██║  ██║
 ╚══════╝╚═╝  ╚═╝╚═╝  ╚═══╝  ╚═╝  ╚═╝
`
</script>

<style scoped>
.terminal-header {
  background-color: #111;
  padding: 20px;
  text-align: center;
  border-bottom: 2px solid #00ff00;
}

.terminal-logo {
  font-family: 'JetBrains Mono', monospace;
  color: #00ff00;
  font-size: 14px;
  line-height: 1.2;
  margin: 0;
  white-space: pre;
}

.terminal-intro {
  color: #ccc;
  font-family: 'JetBrains Mono', monospace;
  font-size: 16px;
  margin-top: 10px;
}
</style>