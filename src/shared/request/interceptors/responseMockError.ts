import { mock } from '@/mock/mock.ts'
import { isAxiosError } from 'axios'

/**
 * @Description: 响应拦截器：模拟错误响应
 * @Description: 需要运行开发命令 `npm run dev:mock` 或者 `pnpm dev:mock` 才会生效
 * @Description: 仅在开发环境 并且 `--mode mock` 模式下生效
 * @Author: xmasuhai
 * @Date: 2027-01-02 16:11:59
 * @LastEditors: xmasuhai
 * @LastEditTime: 2027-01-02 18:48:39
 * @FilePath: src/shared/request/interceptors/responseMockError.ts
 */
export const responseMockError = (error: unknown) => {
  if (import.meta.env.MODE !== 'mock' && import.meta.env.PROD) {
    return Promise.reject(error)
  }
  if (!isAxiosError(error) || !error.response) {
    throw error
  }
  mock(error.response)
  // 拦截错误
  if (error.response.status >= 400) {
    throw error
  } else {
    // 成功返回
    return error.response
  }
}
