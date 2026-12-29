import { requestApiV1 } from '@/shared/request/HttpClient.ts'
import type { AxiosResponse } from 'axios'
import type { Resource, User } from '@/global'
import { useGlobalHintsBus } from '@/shared/events/useGlobalHintsBus.ts'

const { emit } = useGlobalHintsBus('validate')

/**
 * @Description: 请求用户信息
 * @Author: xmasuhai
 * @Date: 2026-12-10 23:16:04
 * @LastEditors: xmasuhai
 * @LastEditTime: 2026-12-29 15:16:54
 * @FilePath: src/apis/v1/me.ts
 */

export let requestMePromise: Promise<AxiosResponse<Resource<User>>> | undefined

/** 更新用户信息 */
export const refreshMe = () => {
  requestMePromise = requestApiV1.get<Resource<User>>('/me').catch((error) => {
    emit({ type: 'warning', message: '请先登录' })
    return Promise.reject(error)
  })
  return requestMePromise
}
