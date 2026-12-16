import vue from '@vitejs/plugin-vue'
import { defineConfig } from 'vite'
import { qiankun } from '@qiankunjs/bundler-plugin/vite';


// https://vite.dev/config/
export default defineConfig({
  plugins: [vue(), qiankun()],
  base: "./",
  build: {
    rollupOptions: {
      preserveEntrySignatures: "strict", // 保留入口模块的导出
      output: {
        format: "es",
      }
    }
  }
})
