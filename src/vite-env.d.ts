/**
 * @Description: 获取以 VITE_ 为前缀的用户自定义环境变量的 TypeScript 智能提示
 * @Author: xmasuhai
 * @Date: 2026-12-07 15:25:00
 * @LastEditors: xmasuhai
 * @LastEditTime: 2026-12-19 20:21:53
 * @FilePath: src/vite-env.d.ts
 */

// vite-env.d.ts
declare const __IS_DEV__: boolean

interface ViteTypeOptions {
  // 添加这行代码，你就可以将 ImportMetaEnv 的类型设为严格模式，
  // 这样就不允许有未知的键值了。
  strictImportMetaEnv: unknown
}

interface ImportMetaEnv {
  readonly VITE_APP_TITLE: string
  readonly VITE_PROXY_TARGET: string
  readonly NODE_ENV: string
  readonly VITE_API_PROXY_TARGET: string
  readonly VITE_API_BASE_URL: string
  readonly VITE_DEMO_VALIDATION_CODE: string
  readonly VITE_ALLOW_MOCK_HOSTS: string
  // 更多环境变量...
}

interface ImportMeta {
  readonly env: ImportMetaEnv
}

// 不用导出，直接使用，已在 tsconfig.json 中配置
// export { ImportMeta, ImportMetaEnv, ViteTypeOptions }
