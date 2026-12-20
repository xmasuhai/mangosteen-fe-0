import { ConfigEnv, loadEnv, PluginOption } from 'vite'
import vue from '@vitejs/plugin-vue'
import vueJsx from '@vitejs/plugin-vue-jsx'
import vueDevTools from 'vite-plugin-vue-devtools'
import unoCSS from 'unocss/vite'
import jsxScoped from '@10coding/vite-plugin-jsx-scoped'
import AutoImport from 'unplugin-auto-import/vite'
/* UI库插件 */
import Components from 'unplugin-vue-components/vite'
import { VantResolver } from 'unplugin-vue-components/resolvers'
/* https mock 配置 */
// import mkcert from 'vite-plugin-mkcert'
// import basicSsl from '@vitejs/plugin-basic-ssl'
/* svg-sprites 图标方案 */
import { svgoStore } from '../src/plugins/svgoStore.ts'
// import { createSvgIconsPlugin } from 'vite-plugin-svg-icons-ng'
/* 控制台水印 */
import { consoleBanner } from 'vite-plugin-console-banner'
import { mockDevServerPlugin } from 'vite-plugin-mock-dev-server'

/**
 * @Description: vite 插件配置列表
 * @Description: 注意插件被导入 `vite.config.ts` 的 export default defineConfig()语句中，相对源代码根路径 `src/..`
 * @Author: xmasuhai
 * @Date: 2026-12-07 16:42:54
 * @LastEditors: xmasuhai
 * @LastEditTime: 2026-12-20 16:33:29
 * @FilePath: configs/genVitePlugins.ts
 */
export const genVitePlugins: ({ command, mode }: ConfigEnv) => PluginOption[] = ({
  command,
  mode,
}) => {
  // 第三个参数设为 '' 表示加载所有环境变量，而不局限于 `VITE_` 前缀
  const env = loadEnv(mode, process.cwd(), '') as unknown as ImportMetaEnv

  return [
    // svg精灵图标方案
    svgoStore(),
    /*
    createSvgIconsPlugin({
      // iconDirs: ['../src/assets/icons'],
      iconDirs: ['@/assets/icons'],
      bakerOptions: {
        svgoOptions: {
          plugins: [
            'cleanupAttrs',
            'removeDoctype',
            'removeComments',
            'removeTitle',
            'removeDesc',
            'removeEmptyAttrs',
            {
              name: 'removeAttrs',
              params: {
                attrs: '(data-name|data-xxx)',
              },
            },
          ],
        },
      },
    }),
    */

    unoCSS(),
    jsxScoped({ warnMultiScopedImport: true }),
    vue(),
    vueJsx({
      transformOn: true,
      mergeProps: true,
    }),
    AutoImport({
      dts: 'src/auto-imports.d.ts',
      resolvers: [VantResolver()],
    }),
    Components({
      dts: 'src/components.d.ts',
      resolvers: [VantResolver()],
    }),
    vueDevTools({
      launchEditor: 'webstorm',
    }),

    // 自动启用 TLS + HTTP/2 自动在主机中安装证书
    // mkcert(),
    // 自动启用 TLS + HTTP/2 自动在主机中安装假证书
    /*
    basicSsl({
      /!** name of certification *!/
      name: 'test',
      /!** custom trust domains *!/
      domains: ['*.custom.com'],
      /!** optional, days before certificate expires *!/
      ttlDays: 30,
      /!** custom certification directory *!/
      certDir: '/Users/.../.devServer/cert',
    }),
    */

    // 仅 mock 环境有效 pnpm dev --mode mock
    mockDevServerPlugin({
      dir: './src/mock',
      enabled: command === 'serve' && mode === 'mock',
      reload: true,
      prefix: [env.VITE_API_BASE_URL], // '/api/v1' 只处理这些前缀的请求
      awaitInitialLoad: command === 'serve' && mode === 'mock',
      exclude: ['**/*.d.{js,ts,cjs,mjs,json,json5}', '**/node_modules/**'],
    }),

    consoleBanner({
      enable: command === 'build' || mode === 'production',
      text: 'xmasuhai.xyz',
      font: 'big',
      color: '#476EE3',
      badges: [
        { label: '山竹记账-vue版', url: 'https://xmasuhai.github.io/mangosteen-fe-0-publish/' },
        { label: '徐帅的博客', url: 'https://xmasuhai.xyz' },
        { label: '徐帅${year}简历', url: 'https://xmasuhai.xyz/my-latest-resume/' },
      ],
    }),
  ]
}
