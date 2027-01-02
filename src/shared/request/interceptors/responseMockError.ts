import { mock } from '@/mock/mock.ts'
import { isAxiosError } from 'axios'

/**
 * @Description: 响应拦截器：模拟错误响应
 * @Author: xmasuhai
 * @Date: 2027-01-02 16:11:59
 * @LastEditors: xmasuhai
 * @LastEditTime: 2027-01-02 16:15:45
 * @FilePath: src/shared/request/interceptors/responseMockError.ts
 */
export const responseMockError = (error: unknown) => {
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
