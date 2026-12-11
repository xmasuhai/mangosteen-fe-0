import { requestApiV1 } from '@/shared/HttpClient.ts'
import type { AxiosResponse } from 'axios'

/**
 * @Description: 请求用户信息
 * @Author: xmasuhai
 * @Date: 2026-12-10 23:16:04
 * @LastEditors: xmasuhai
 * @LastEditTime: 2026-12-10 23:52:37
 * @FilePath: src/apis/me.ts
 */

export let requestMePromise:
  | Promise<
      AxiosResponse<{
        resource: {
          id: number
        }
      }>
    >
  | undefined

/** 更新用户信息 */
export const refreshMe = () => {
  requestMePromise = requestApiV1.get<{ resource: { id: number } }>('/me')
  return requestMePromise
}
