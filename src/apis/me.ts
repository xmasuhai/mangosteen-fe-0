import { requestApiV1 } from '@/shared/HttpClient.ts'
import type { AxiosResponse } from 'axios'

/**
 * @Description:
 * @Author: xmasuhai
 * @Date: 2026-12-10 23:16:04
 * @LastEditors: xmasuhai
 * @LastEditTime: 2026-12-10 23:26:45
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

export const refreshMe = () => {
  requestMePromise = requestApiV1.get<{ resource: { id: number } }>('/me')
  return requestMePromise
}
