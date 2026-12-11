import { requestApiV1 } from '@/shared/HttpClient.ts'
import type { AxiosResponse } from 'axios'
import type { Resource, User } from '@/global'

/**
 * @Description: 请求用户信息
 * @Author: xmasuhai
 * @Date: 2026-12-10 23:16:04
 * @LastEditors: xmasuhai
 * @LastEditTime: 2026-12-11 16:56:15
 * @FilePath: src/apis/v1/me.ts
 */

export let requestMePromise: Promise<AxiosResponse<Resource<User>>> | undefined

/** 更新用户信息 */
export const refreshMe = () => {
  requestMePromise = requestApiV1.get<Resource<User>>('/me')
  return requestMePromise
}
