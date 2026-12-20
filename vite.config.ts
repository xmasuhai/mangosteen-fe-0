import { type ConfigEnv, type UserConfigExport, defineConfig, loadEnv } from 'vite'
import { genVitePlugins } from './configs/genVitePlugins.ts'
import { genViteCssConfig } from './configs/genViteCssConfig.ts'
import { genViteResolveConfig } from './configs/genViteResolveConfig.ts'
import { envDebugConsolelog } from './configs/envDebugConsolelog.ts'

// https://vite.dev/config/
export default defineConfig(({ command, mode }: ConfigEnv) => {
  // 根据当前工作目录中的 `mode` 加载 .env 文件
  // 第三个参数设为 '' 表示加载所有环境变量，而不局限于 `VITE_` 前缀
  const env = loadEnv(mode, process.cwd(), '') as unknown as ImportMetaEnv
  envDebugConsolelog({ enable: false, env, mode, command })

  console.log('defineConfig_______________________')
  console.log('%c 2 --> env: ', 'color:#0f0;', env)

  console.log('_______________________defineConfig')
  return {
    // base: '/mangosteen-fe-0-publish/', // pnpm deploy --base='/mangosteen-fe-0-publish/'
    define: {
      __IS_DEV__: command === 'serve',
    },
    plugins: [...genVitePlugins({ command, mode })],
    server: {
      proxy: {
        '^/api/v1': {
          target: env.VITE_API_PROXY_TARGET,
          changeOrigin: true,
          rewrite: (path) => path,
        },
      },
    },
    resolve: genViteResolveConfig(),
    css: genViteCssConfig(),
  }
}) satisfies UserConfigExport
