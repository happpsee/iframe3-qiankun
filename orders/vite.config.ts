import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { qiankun } from '@qiankunjs/bundler-plugin/vite';


export default defineConfig({ 
    base:"./",
    plugins: [react(), qiankun()],
    build: {
        rollupOptions: {
            preserveEntrySignatures: "strict", // 保留入口模块的导出
            output:{
                format: "es",
            }
        }
    }
})
