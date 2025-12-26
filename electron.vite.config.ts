import { resolve } from 'path'
import { defineConfig,externalizeDepsPlugin  } from 'electron-vite'
import vue from '@vitejs/plugin-vue'

export default defineConfig({
  main: {
      // 使用 externalizeDepsPlugin 插件，将 node_modules 里的依赖包自动标记为外部依赖，避免被打包进主进程产物，提升构建速度和兼容性。
    plugins: [externalizeDepsPlugin()]
  },
  preload: {
      plugins: [externalizeDepsPlugin()]
  },
  renderer: {
    resolve: {
      alias: {
        '@renderer': resolve('src/renderer/src')
      }
    },
    plugins: [vue()]
  }
})
