import { execFileSync } from 'node:child_process'
import { writeFileSync } from 'node:fs'
import { resolve } from 'node:path'

// 在仓库子路径下使用相对地址，保留本地三个端口的开发和预览方式。
const output = resolve('pages-dist')
const env = { ...process.env, VITE_USERS_URL: './users/', VITE_ORDERS_URL: './orders/' }

// 主应用先清空站点目录，再将两个子应用分别构建到自己的子目录。
for (const [app, folder] of [['admin', '.'], ['users', 'users'], ['orders', 'orders']]) {
  execFileSync(process.execPath, [
    process.env.npm_execpath, '--dir', app, 'exec', 'vite', 'build',
    '--base', './', '--outDir', resolve(output, folder), '--emptyOutDir',
  ], { stdio: 'inherit', env })
}
writeFileSync(resolve(output, '.nojekyll'), '')
