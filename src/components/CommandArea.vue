<template>
  <div class="terminal-body">
    <div class="terminal-history" ref="historyRef">
      <div v-for="(entry, index) in history" :key="index" class="history-entry">
        <div class="command-line">
          <span class="prompt">parth@terminal:~$</span>
          <span class="command">{{ entry.command }}</span>
        </div>
        <div class="output" v-html="entry.output"></div>
      </div>
    </div>
    <div class="terminal-input-row">
      <span class="prompt">parth@terminal:~$</span>
      <input
        v-model="currentCommand"
        @keydown="handleKeydown"
        ref="inputRef"
        class="terminal-input"
        type="text"
        autofocus
      />
    </div>
  </div>
</template>

<script setup>
import { ref, nextTick, onMounted } from 'vue'
import { getOutput } from '../utils/commands.js'

const history = ref([])
const currentCommand = ref('')
const inputRef = ref(null)
const historyRef = ref(null)

const handleKeydown = (e) => {
  if (e.key === 'Enter') {
    executeCommand()
  }
}

const executeCommand = async () => {
  const cmd = currentCommand.value.trim()
  if (cmd) {
    if (cmd.toLowerCase() === 'clear') {
      history.value = []
    } else {
      const output = await getOutput(cmd)
      history.value.push({ command: cmd, output })
    }
    currentCommand.value = ''
    nextTick(() => {
      if (historyRef.value) {
        historyRef.value.scrollTop = historyRef.value.scrollHeight
      }
    })
  }
}

onMounted(() => {
  inputRef.value.focus()
})
</script>

<style scoped>
.terminal-body {
  padding: 20px;
  background-color: #000;
  color: #00ff00;
  font-family: 'JetBrains Mono', monospace;
  height: 400px;
  overflow-y: auto;
}

.terminal-history {
  margin-bottom: 10px;
  max-height: 350px;
  overflow-y: auto;
}

.history-entry {
  margin-bottom: 10px;
}

.command-line {
  display: flex;
  align-items: center;
}

.prompt {
  color: #00ff00;
  margin-right: 10px;
}

.command {
  color: #fff;
}

.output {
  margin-left: 20px;
  white-space: pre-wrap;
}

.terminal-input-row {
  display: flex;
  align-items: center;
}

.terminal-input {
  flex: 1;
  background: transparent;
  border: none;
  color: #00ff00;
  font-family: 'JetBrains Mono', monospace;
  font-size: 16px;
  outline: none;
}
</style>