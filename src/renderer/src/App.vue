<template>
  <div class="container">
    <h1>Electron + Vue + Python 示例</h1>
    
    <div class="input-group">
      <input v-model="inputText" placeholder="输入参数">
      <button @click="runPython">运行 Python</button>
    </div>

    <div class="result" v-if="result">
      <h3>Python 返回结果：</h3>
      <pre>{{ result }}</pre>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'

const inputText = ref('')
const result = ref(null)

async function runPython() {
  try {
    const args = inputText.value.split(' ').filter(Boolean)
    result.value = await window.api.runPython(args)
    console.log(result.value);
  
  } catch (error) {
    result.value = { error: String(error) }
  }
}
</script>

<style>
.container {
  padding: 20px;
}

.input-group {
  margin: 20px 0;
}

input {
  padding: 8px;
  margin-right: 10px;
}

button {
  padding: 8px 16px;
}

.result {
  margin-top: 20px;
  padding: 10px;
  background: #f5f5f5;
  border-radius: 4px;
  color: #000;
}

pre {
  white-space: pre-wrap;
}
</style>
