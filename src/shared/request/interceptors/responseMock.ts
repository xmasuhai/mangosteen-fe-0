import { mock } from '@/mock/mock.ts'
import type { AxiosResponse } from 'axios'

/**
 * @Description: 响应拦截器：模拟响应数据
 * @Description: 需要运行开发命令 `npm run dev:mock` 或者 `pnpm dev:mock` 才会生效
 * @Description: 仅在开发环境 并且 `--mode mock` 模式下生效
 * @Author: xmasuhai
 * @Date: 2027-01-02 16:11:48
 * @LastEditors: xmasuhai
 * @LastEditTime: 2027-01-02 18:46:04
 * @FilePath: src/shared/request/interceptors/responseMock.ts
 */
export const responseMock = (response: AxiosResponse<unknown>) => {
  if (import.meta.env.MODE !== 'mock' && import.meta.env.PROD) {
    return response
  }
  mock(response)

  console.log('interceptors.response mock_______________________')
  console.log(response)
  console.log('response.status', response.status)
  console.log('_______________________interceptors.response mock')

  if (response.status >= 400) {
    throw { response }
  }
  return response
}
