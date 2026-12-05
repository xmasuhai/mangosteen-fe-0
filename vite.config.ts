import { fileURLToPath, pathToFileURL, URL } from 'node:url'
import { type ConfigEnv, type UserConfigExport,  defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import vueJsx from '@vitejs/plugin-vue-jsx'
import vueDevTools from 'vite-plugin-vue-devtools'
import unoCSS from 'unocss/vite'
import jsxScoped from '@10coding/vite-plugin-jsx-scoped'
import { svgoStore } from './src/plugins/svgoStore.ts'
import AutoImport from 'unplugin-auto-import/vite'
import Components from 'unplugin-vue-components/vite'
import { VantResolver } from 'unplugin-vue-components/resolvers'
import { consoleBanner } from "vite-plugin-console-banner"
// import { createSvgIconsPlugin } from 'vite-plugin-svg-icons-ng'
// import mkcert from 'vite-plugin-mkcert'
// import basicSsl from '@vitejs/plugin-basic-ssl'

// https://vite.dev/config/
export default defineConfig(({ command,}: ConfigEnv ) => ({
  // base: '/mangosteen-fe-0-publish/', // pnpm deploy --base='/mangosteen-fe-0-publish/'
  define: {
    __IS_DEV__: command === 'serve',
  },
  plugins: [
    // svg精灵图标方案
    svgoStore(),
    /*
    createSvgIconsPlugin({
      iconDirs: ['src/assets/icons'],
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
      dts: './src/auto-imports.d.ts',
      resolvers: [
        VantResolver(),
      ],
    }),
    Components({
      dts: './src/components.d.ts',
      resolvers: [
        VantResolver(),
      ],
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

    consoleBanner({
      enable: command === 'build',
      text: "xmasuhai.xyz",
      font: "big",
      color: "#476EE3",
      badges: [
        { label: "山竹记账-vue版", url: "http://xmasuhai.github.io/mangosteen-fe-0-publish/" },
        { label: "徐帅的博客", url: "https://xmasuhai.xyz" },
        { label: "徐帅${year}简历", url: "https://xmasuhai.xyz/my-latest-resume/" },
      ],
    }),
  ],
  server: {
    proxy: {
      '^/api/v1': {
        // 宿主机本地测试
        // target: 'http://localhost:3001',
        // target: 'http://127.0.0.1:3001',
        // 容器内部本地生测试
        // target: 'http://host.docker.internal:3001',
        // 云服务器（已在`/etc/hosts`中映射地址 server1）
        target: 'http://server1:3000',
        // target: 'http://182.92.225.245:3000',
        // changeOrigin: true,
        // rewrite: path => path,
      },
    },
  },
  resolve: {
    // 开启 Vite 8 的原生 tsconfig 路径解析支持
    tsconfigPaths: true,
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
      '@src': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
  css: {
    preprocessorOptions: {
      scss: {
        // 自定义 importers 解析 @/ 别名
        importers: [
          {
            findFileUrl(url) {
              if (!url.startsWith('@/')) return null;
              return new URL(url.substring(2), pathToFileURL('./src'));
            }
          },
        ],
      },
    },
  },
})) satisfies UserConfigExport
