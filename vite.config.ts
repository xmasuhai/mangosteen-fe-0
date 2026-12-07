import { type ConfigEnv, type UserConfigExport, defineConfig, loadEnv } from 'vite'
import { genVitePlugins } from './configs/genViteConfigs.ts'
import { genViteCssConfig } from './configs/genViteCssConfig.ts'
import { genViteResolveConfig } from './configs/genViteResolveConfig.ts'

// https://vite.dev/config/
export default defineConfig(({ command, mode }: ConfigEnv) => {
  // 根据当前工作目录中的 `mode` 加载 .env 文件
  // 第三个参数设为 '' 表示加载所有环境变量，而不局限于 `VITE_` 前缀
  const env = loadEnv(mode, process.cwd(), '')
  return {
    // base: '/mangosteen-fe-0-publish/', // pnpm deploy --base='/mangosteen-fe-0-publish/'
    define: {
      __IS_DEV__: command === 'serve',
    },
    plugins: [...genVitePlugins({ command, mode: process.env.NODE_ENV ?? 'development' })],
    server: {
      proxy: {
        '^/api/v1': {
          target: env.VITE_API_PROXY_TARGET,
          // 宿主机本地测试
          // target: 'http://localhost:3001',
          // target: 'http://127.0.0.1:3001',
          // 容器内部本地生测试
          // target: 'http://host.docker.internal:3001',
          // 云服务器（已在`/etc/hosts`中映射地址 server1）
          // target: 'http://server1:3000',
          // target: 'http://182.92.225.245:3000',
          // changeOrigin: true,
          // rewrite: path => path,
        },
      },
    },
    resolve: genViteResolveConfig(),
    css: genViteCssConfig(),
  }
}) satisfies UserConfigExport
